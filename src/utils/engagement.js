import { useEffect, useState } from 'react';
import { resumeData } from '../data/resumeData';

// ---------- 觸擊率（瀏覽次數）計數 ----------
// views：每次載入頁面 +1（同一分頁 session 內重新整理不重複計算）
// visitors：每個瀏覽器只在第一次造訪時 +1
// bookingClicks：「預約合作會議」按鈕點擊次數
// 本機開發（localhost）使用獨立的 -dev 計數空間。

const { analytics } = resumeData;
// 本機開發、或直接用 file:// 打開建置檔案時，都算本機
const isLocal = () =>
  typeof window !== 'undefined' &&
  (window.location.protocol === 'file:' ||
    /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname));

// 搜尋引擎爬蟲、預覽機器人、自動化/無頭瀏覽器：只讀數字，不計數
const BOT_UA = /bot|crawl|spider|slurp|google-inspectiontool|googleother|lighthouse|headless|phantomjs|facebookexternalhit|embedly|preview|bingpreview|yandex|baidu|duckduck|semrush|ahrefs/i;
const isBot = () =>
  typeof navigator !== 'undefined' &&
  (navigator.webdriver === true || BOT_UA.test(navigator.userAgent || ''));

// 本機開發改用獨立的 -dev 計數空間，可以測試計數，又不會灌到正式網站的數字
const namespace = () => (isLocal() ? `${analytics.namespace}-dev` : analytics.namespace);

const api = (action, key) =>
  `${analytics.apiBase}/${action}/${namespace()}/${key}`;

const request = async (action, key) => {
  try {
    const res = await fetch(api(action, key));
    if (res.status === 404) return 0; // 尚未建立的 key（還沒有人造訪 / 點擊）
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
};

// 部分隱私模式存取 storage 會丟例外，失敗時視為無法記錄
const getStore = (name) => {
  try {
    const s = window[name];
    s.getItem('__probe');
    return s;
  } catch {
    return null;
  }
};

// 回傳 [數值, 這次是否有 +1]
const countOnce = async (storeName, flag, key) => {
  const s = getStore(storeName);
  if (isBot() || !s || s.getItem(flag)) return [await request('get', key), false];
  try {
    s.setItem(flag, '1');
  } catch {
    // 寫入失敗仍計一次
  }
  return [await request('hit', key), true];
};

// 每日瀏覽數：另外記在 views-YYYYMMDD（UTC 日期）這種 key，給折線圖用
const dayKey = (d) => `views-${d.toISOString().slice(0, 10).replace(/-/g, '')}`;

export const useVisitStats = () => {
  const [stats, setStats] = useState({ views: null, visitors: null, bookingClicks: null, loading: true });

  useEffect(() => {
    if (!analytics.enabled) return;
    let alive = true;
    Promise.all([
      countOnce('sessionStorage', 'jw_viewed', 'views'),
      countOnce('localStorage', 'jw_visitor', 'visitors'),
      request('get', 'booking-clicks')
    ]).then(([[views, viewHit], [visitors], bookingClicks]) => {
      if (viewHit) request('hit', dayKey(new Date()));
      if (alive) setStats({ views, visitors, bookingClicks, loading: false });
    });
    return () => {
      alive = false;
    };
  }, []);

  return stats;
};

// 最近 days 天的每日瀏覽數（由舊到新）。active 為 true 時才發請求
// （Abacus 限制每 IP 每 10 秒 30 次，所以只抓 14 天、等區塊快進畫面才抓）。
export const useDailyViews = (days, active) => {
  const [series, setSeries] = useState(null);

  useEffect(() => {
    if (!analytics.enabled || !active || series) return;
    let alive = true;
    const today = new Date();
    const dates = Array.from({ length: days }, (_, i) => {
      const d = new Date(today);
      d.setUTCDate(d.getUTCDate() - (days - 1 - i));
      return d;
    });
    // 稍等一下，讓今天這次瀏覽先記進去
    const t = setTimeout(() => {
      const getAll = (keys) => Promise.all(keys.map((d) => request('get', dayKey(d))));
      getAll(dates)
        .then(async (values) => {
          // 被限流（null）的天數，隔幾秒重抓一次
          const idx = values.map((v, i) => (v == null ? i : -1)).filter((i) => i >= 0);
          if (!idx.length) return values;
          await new Promise((r) => setTimeout(r, 4000));
          const again = await getAll(idx.map((i) => dates[i]));
          const out = [...values];
          idx.forEach((i, k) => { out[i] = again[k]; });
          return out;
        })
        .then((values) => {
          if (alive) setSeries(dates.map((date, i) => ({ date, value: values[i] })));
        });
    }, 800);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [days, active, series]);

  return series;
};

export const trackBookingClick = () => {
  if (analytics.enabled && !isBot()) request('hit', 'booking-clicks');
};

// ---------- Google Calendar 預約連結 ----------
export const bookingUrl = () => {
  const { booking, personal } = resumeData;
  if (booking.url) return booking.url;

  // 沒有設定預約頁時：開啟一個預填好、邀請 Jerry 的 Google Calendar 新活動
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: booking.title,
    details: booking.details,
    add: personal.email
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export const formatCount = (n) =>
  typeof n === 'number' ? n.toLocaleString('en-US') : '—';
