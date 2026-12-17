import { useEffect, useState } from 'react';
import { resumeData } from '../data/resumeData';

// ---------- 觸擊率（瀏覽次數）計數 ----------
// views：每次載入頁面 +1（同一分頁 session 內重新整理不重複計算）
// visitors：每個瀏覽器只在第一次造訪時 +1
// bookingClicks：「預約合作會議」按鈕點擊次數
// 本機開發（localhost）使用獨立的 -dev 計數空間。

const { analytics } = resumeData;
const isLocal = () =>
  typeof window !== 'undefined' &&
  /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);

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

const countOnce = (storeName, flag, key) => {
  const s = getStore(storeName);
  if (!s || s.getItem(flag)) return request('get', key);
  try {
    s.setItem(flag, '1');
  } catch {
    // 寫入失敗仍計一次
  }
  return request('hit', key);
};

export const useVisitStats = () => {
  const [stats, setStats] = useState({ views: null, visitors: null, bookingClicks: null, loading: true });

  useEffect(() => {
    if (!analytics.enabled) return;
    let alive = true;
    Promise.all([
      countOnce('sessionStorage', 'jw_viewed', 'views'),
      countOnce('localStorage', 'jw_visitor', 'visitors'),
      request('get', 'booking-clicks')
    ]).then(([views, visitors, bookingClicks]) => {
      if (alive) setStats({ views, visitors, bookingClicks, loading: false });
    });
    return () => {
      alive = false;
    };
  }, []);

  return stats;
};

export const trackBookingClick = () => {
  if (analytics.enabled) request('hit', 'booking-clicks');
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
