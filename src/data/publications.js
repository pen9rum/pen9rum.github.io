import scholar from './scholar.json';
import { resumeData } from './resumeData';

const normalize = (s = '') => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const FALLBACK_TOPIC = 'Other';

const findExtra = (title) => {
  const t = normalize(title);
  return resumeData.publicationExtras.find((e) => t.startsWith(normalize(e.match)));
};

const isArxiv = (venue = '') => !venue || /arxiv|preprint/i.test(venue);

// 只有正式錄取的論文寫會議名稱，其他一律顯示 arXiv。
// extras 標 Accepted → 用 extras 的會議名稱；
// Scholar 上的 venue 已經是正式會議 → 自動視為錄取；
// 其他 → arXiv 預印本。
const venueAndStatus = (p, extra) => {
  if (extra.status === 'Accepted') return { status: 'Accepted', venue: extra.venue || p.venue };
  if (!isArxiv(p.venue)) return { status: 'Accepted', venue: p.venue };
  return { status: 'Preprint', venue: 'arXiv' };
};

// 主題標籤：一篇可有多個。extras.topics 手動指定，否則自動判斷：
// 標題命中的標籤 + 摘要裡出現 3 次以上的標籤；都沒有時，放寬到摘要出現 2 次。
const { publicationTopics: TOPICS } = resumeData;
const hits = (re, text = '') => (text.match(new RegExp(re.source, 'gi')) || []).length;
const deriveTopics = (title, abstract = '') => {
  const fromTitle = TOPICS.filter((t) => hits(t.match, title) > 0);
  const strong = TOPICS.filter((t) => hits(t.match, abstract) >= 3);
  let found = [...new Set([...fromTitle, ...strong])];
  if (!found.length) found = TOPICS.filter((t) => hits(t.match, abstract) >= 2);
  return found.length ? found.map((t) => t.label) : [FALLBACK_TOPIC];
};
const orderTopics = (list) => {
  const order = TOPICS.map((t) => t.label);
  const rank = (x) => (order.includes(x) ? order.indexOf(x) : order.length);
  return [...list].sort((a, b) => rank(a) - rank(b));
};

// 依作者順序自動判斷順位（共同第一作者無法從 Scholar 判斷，需在 extras 指定）
const ME = /^(j\.? ?wang|jerry wang|wang, j\.?)\*?$/i;
const deriveRole = (authors = '') => {
  const idx = authors.split(',').map((a) => a.trim()).findIndex((a) => ME.test(a));
  if (idx === 0) return 'First Author';
  if (idx === 1) return 'Second Author';
  return idx > 1 ? 'Co-author' : undefined;
};

// Scholar 上第一次出現後 45 天內標示為 New
const NEW_DAYS = 45;
const isRecent = (date) =>
  Boolean(date) && Date.now() - new Date(date).getTime() < NEW_DAYS * 86400000;

// Scholar 是主要資料來源；publicationExtras 只負責補充。
const fromScholar = (scholar.publications || []).map((p) => {
  const extra = findExtra(p.title) || {};
  return {
    ...p,
    id: extra.id,
    topics: orderTopics(extra.topics || deriveTopics(p.title, p.abstract)),
    role: extra.role || deriveRole(p.authors),
    ...venueAndStatus(p, extra),
    featured: Boolean(extra.featured),
    isNew: isRecent(p.firstSeen),
    source: 'scholar',
    links: {
      pdf: p.arxiv || undefined,
      ...(extra.links || {}),
      scholar: p.scholarUrl
    }
  };
});

const scholarTitles = new Set(fromScholar.map((p) => normalize(p.title)));
const manual = resumeData.manualPublications
  .filter((p) => !scholarTitles.has(normalize(p.title)))
  .map((p) => ({
    ...p,
    topics: orderTopics(p.topics || deriveTopics(p.title, p.abstract)),
    citations: null,
    source: 'manual',
    links: p.links || {}
  }));

const statusRank = { Accepted: 0, Published: 0, 'Under Review': 1, Preprint: 2, Manuscript: 3 };

export const publications = [...fromScholar, ...manual].sort(
  (a, b) =>
    (b.year || 0) - (a.year || 0) ||
    (statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9)
);

// Selected：手動標 featured、第一/共同第一作者、或新論文 → 新論文自動出現
export const isSelected = (p) => p.featured || p.isNew || /first/i.test(p.role || '');

// 標籤顏色用的 CSS class 名稱："IR / RAG" → "ir-rag"
export const topicSlug = (t = '') => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// 篩選分頁：有論文的主題才顯示
export const publicationTopics = [
  ...TOPICS.map((t) => t.label),
  FALLBACK_TOPIC
].filter((t) => publications.some((p) => p.topics.includes(t)));

export const scholarMeta = {
  metrics: scholar.metrics || {},
  updatedAt: scholar.updatedAt,
  alphaxivUpdatedAt: scholar.alphaxivUpdatedAt,
  profileUrl: scholar.profileUrl
};

// 將作者名單中的本人名字加粗
export const highlightAuthor = (authors = '') =>
  authors.replace(/\b(Jerry Wang|Wang, J\.|J\.? Wang)\b/g, '<strong>$1</strong>');
