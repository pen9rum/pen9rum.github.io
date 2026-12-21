"""Fetch publications and citation metrics from a Google Scholar profile.

Writes src/data/scholar.json, which the site reads at build time. Papers that
Scholar lists without an arXiv link are looked up on arXiv by title.
Also reads the author's citation total from alphaXiv (metrics.alphaxivCitations).
Uses only the Python standard library.

If Scholar blocks the request or the page cannot be parsed, the existing
scholar.json is left untouched and the script exits with a non-zero code.

Usage:
    python scripts/fetch_scholar.py [--user NzBilksAAAAJ]
"""

import argparse
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_USER = "NzBilksAAAAJ"
OUT_PATH = Path(__file__).resolve().parent.parent / "src" / "data" / "scholar.json"
BASE = "https://scholar.google.com"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}


def fetch(url: str, retries: int = 3) -> str:
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=30) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except Exception as err:  # noqa: BLE001
            last_err = err
            time.sleep(5 * (attempt + 1))
    raise RuntimeError(f"Failed to fetch {url}: {last_err}")


def text(fragment: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def parse_profile(page: str, user: str) -> dict:
    if "gsc_a_tr" not in page:
        raise RuntimeError("No publication rows found (blocked by Scholar or layout changed)")

    # Metrics table: All / Since-year pairs for Citations, h-index, i10-index.
    nums = [int(n) for n in re.findall(r'class="gsc_rsb_std">(\d+)<', page)]
    metrics = {}
    if len(nums) >= 6:
        metrics = {
            "citations": nums[0],
            "citationsRecent": nums[1],
            "hIndex": nums[2],
            "hIndexRecent": nums[3],
            "i10Index": nums[4],
            "i10IndexRecent": nums[5],
        }

    pubs = []
    for row in re.findall(r'<tr class="gsc_a_tr">(.*?)</tr>', page, flags=re.S):
        title_m = re.search(r'<a href="([^"]+)" class="gsc_a_at">(.*?)</a>', row, flags=re.S)
        if not title_m:
            continue
        grays = re.findall(r'<div class="gs_gray">(.*?)</div>', row, flags=re.S)
        authors = text(grays[0]) if grays else ""
        venue_raw = grays[1] if len(grays) > 1 else ""
        venue = text(re.sub(r'<span class="gs_oph">.*?</span>', "", venue_raw, flags=re.S))
        cites_m = re.search(r'class="gsc_a_ac[^"]*">(\d*)</a>', row)
        year_m = re.search(r'class="gsc_a_h gsc_a_hc gs_ibl">(\d{4})<', row)
        arxiv_m = re.search(r"arXiv:(\d{4}\.\d{4,5})", venue)

        pubs.append({
            "title": text(title_m.group(2)),
            "authors": authors,
            "venue": venue,
            "year": int(year_m.group(1)) if year_m else None,
            "citations": int(cites_m.group(1)) if cites_m and cites_m.group(1) else 0,
            "scholarUrl": BASE + html.unescape(title_m.group(1)),
            "arxiv": f"https://arxiv.org/abs/{arxiv_m.group(1)}" if arxiv_m else None,
        })

    if not pubs:
        raise RuntimeError("Parsed zero publications")

    return {
        "user": user,
        "profileUrl": f"{BASE}/citations?user={user}&hl=en",
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "metrics": metrics,
        "publications": pubs,
    }


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def find_arxiv_by_title(title: str) -> str | None | bool:
    """Return the arXiv URL, None if arXiv has no such paper, or False on a network error."""
    words = re.sub(r"[^A-Za-z0-9 ]+", " ", title).split()
    q = urllib.parse.quote('ti:"' + " ".join(words) + '"')
    try:
        req = urllib.request.Request(
            f"https://export.arxiv.org/api/query?search_query={q}&max_results=5", headers=HEADERS)
        with urllib.request.urlopen(req, timeout=30) as resp:
            xml = resp.read().decode("utf-8", errors="replace")
    except Exception:  # noqa: BLE001
        return False
    finally:
        time.sleep(3)  # arXiv asks automated clients to pause between requests
    for entry in re.findall(r"<entry>(.*?)</entry>", xml, flags=re.S):
        t = re.search(r"<title>(.*?)</title>", entry, flags=re.S)
        i = re.search(r"<id>https?://arxiv.org/abs/([^<]+?)(v\d+)?</id>", entry)
        if t and i and norm(html.unescape(t.group(1))) == norm(title):
            return f"https://arxiv.org/abs/{i.group(1)}"
    return None


def fetch_abstracts(ids: list) -> dict:
    """arXiv id -> abstract (one batched API call). Empty dict on a network error."""
    if not ids:
        return {}
    try:
        req = urllib.request.Request(
            "https://export.arxiv.org/api/query?id_list=" + ",".join(ids) + f"&max_results={len(ids)}",
            headers=HEADERS)
        with urllib.request.urlopen(req, timeout=60) as resp:
            xml = resp.read().decode("utf-8", errors="replace")
    except Exception:  # noqa: BLE001
        return {}
    out = {}
    for entry in re.findall(r"<entry>(.*?)</entry>", xml, flags=re.S):
        i = re.search(r"<id>https?://arxiv.org/abs/([^<]+?)(v\d+)?</id>", entry)
        a = re.search(r"<summary>(.*?)</summary>", entry, flags=re.S)
        if i and a:
            out[i.group(1)] = " ".join(html.unescape(a.group(1)).split())
    return out


def alphaxiv_citations(user: str, arxiv_urls: list) -> int | None:
    """The author's citation total on alphaXiv, found via the author list of
    one of their arXiv papers (matched by Google Scholar id). None if unknown."""
    for u in arxiv_urls[:5]:
        m = re.search(r"arxiv\.org/(?:abs|pdf)/([0-9]+\.[0-9]+)", u or "")
        if not m:
            continue
        try:
            raw = fetch(f"https://api.alphaxiv.org/v2/papers/{m.group(1)}/metadata", retries=1)
            authors = json.loads(raw).get("data", {}).get("authors_v2") or []
        except Exception:  # noqa: BLE001
            continue
        for a in authors:
            r = a.get("researcher") or {}
            if user in ((r.get("links") or {}).get("scholar") or "") and isinstance(r.get("citations"), int):
                return r["citations"]
    return None


def scholar_part(d: dict) -> dict:
    """The Scholar-sourced data only (no timestamps, no alphaXiv numbers)."""
    d = json.loads(json.dumps(d))
    d.pop("updatedAt", None)
    d.pop("alphaxivUpdatedAt", None)
    d.get("metrics", {}).pop("alphaxivCitations", None)
    return d


def main() -> int:
    """Google Scholar and alphaXiv are updated independently: Scholar often
    blocks cloud machines, but the alphaXiv number still refreshes every run.
    updatedAt / alphaxivUpdatedAt record when each source's data last changed.
    Exit code 1 means Scholar was blocked (alphaXiv may still have been saved)."""
    parser = argparse.ArgumentParser()
    parser.add_argument("--user", default=DEFAULT_USER)
    args = parser.parse_args()

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    old = json.loads(OUT_PATH.read_text(encoding="utf-8")) if OUT_PATH.exists() else {}

    url = f"{BASE}/citations?user={args.user}&hl=en&cstart=0&pagesize=100&sortby=pubdate"
    try:
        data = parse_profile(fetch(url), args.user)
        scholar_ok = True
    except Exception as err:  # noqa: BLE001
        print(f"[scholar] {err}; keeping existing Scholar data", file=sys.stderr)
        if not old:
            return 1
        data = json.loads(json.dumps(old))
        scholar_ok = False

    if scholar_ok:
        # Papers Scholar lists without an arXiv link: look them up on arXiv by title
        known = {norm(p["title"]): p for p in old.get("publications", [])}
        today = now[:10]
        for p in data["publications"]:
            prev = known.get(norm(p["title"]), {})
            # First time this paper showed up on Scholar; the site marks recent ones "New".
            # Papers already listed before this field existed get no date (never "New").
            p["firstSeen"] = prev.get("firstSeen") if prev else today
            if prev.get("arxivChecked") and not p["arxiv"]:
                p["arxivChecked"] = True  # looked up before: not on arXiv
                continue
            if p["arxiv"]:
                continue
            found = prev.get("arxiv") or find_arxiv_by_title(p["title"])
            p["arxiv"] = found or None
            if found is None:  # arXiv answered: not there. Do not ask again.
                p["arxivChecked"] = True

        # Abstracts (used on the site to auto-tag topics). Fetched once per paper.
        need = {}
        for p in data["publications"]:
            prev = known.get(norm(p["title"]), {})
            if prev.get("abstract"):
                p["abstract"] = prev["abstract"]
                continue
            m = re.search(r"arxiv\.org/(?:abs|pdf)/([0-9]+\.[0-9]+)", p.get("arxiv") or "")
            if m:
                need[m.group(1)] = p
        if need:
            time.sleep(3)
            for aid, abstract in fetch_abstracts(list(need)).items():
                if aid in need:
                    need[aid]["abstract"] = abstract

        # Keep the old Scholar timestamp when Scholar's data did not change
        data["updatedAt"] = now if (not old or scholar_part(data) != scholar_part(old)) else old.get("updatedAt", now)

    # alphaXiv: refreshed on every run, whether or not Scholar got through
    old_ax = old.get("metrics", {}).get("alphaxivCitations")
    ax = alphaxiv_citations(args.user, [p["arxiv"] for p in data["publications"] if p.get("arxiv")])
    if ax is None:  # alphaXiv unreachable: keep the last known value
        ax = old_ax
    if ax is not None:
        data["metrics"]["alphaxivCitations"] = ax
    data["alphaxivUpdatedAt"] = (
        now if ax != old_ax else old.get("alphaxivUpdatedAt") or old.get("updatedAt") or now
    )

    # Nothing changed: leave the file alone so scheduled runs make no commits
    if old and data == old:
        print("[scholar] no changes" + ("" if scholar_ok else " (Scholar blocked)"))
        return 0 if scholar_ok else 1

    OUT_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    m = data["metrics"]
    print(f"[scholar] {len(data['publications'])} publications, {m.get('citations', '?')} citations, "
          f"alphaXiv {m.get('alphaxivCitations', '?')}" + ("" if scholar_ok else " (Scholar blocked; alphaXiv only)"))
    return 0 if scholar_ok else 1


if __name__ == "__main__":
    sys.exit(main())
