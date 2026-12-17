import React, { useEffect, useRef, useState } from 'react';
import { useDailyViews } from '../utils/engagement';

const DAYS = 14;
const HEIGHT = 200;
const M = { top: 16, right: 16, bottom: 28, left: 36 };

const fmtDay = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// 讓 y 軸最大值落在好讀的數字上（至少 4，避免只有 0/1 時線條擠在底部）
const niceMax = (v) => {
  if (v <= 4) return 4;
  const step = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5, 10].map((m) => m * step).find((n) => n >= v);
};

const ViewsChart = () => {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(null);
  const series = useDailyViews(DAYS, visible);

  // 量寬度（隨螢幕縮放），並等區塊快捲進畫面才抓資料
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { rootMargin: '300px' }
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const ready = series && width > 0;
  const innerW = Math.max(width - M.left - M.right, 1);
  const innerH = HEIGHT - M.top - M.bottom;
  const max = ready ? niceMax(Math.max(...series.map((p) => p.value ?? 0))) : 4;
  const x = (i) => M.left + (i / (DAYS - 1)) * innerW;
  const y = (v) => M.top + innerH - ((v ?? 0) / max) * innerH;
  const ticks = [0, max / 2, max];

  const line = ready ? series.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.value)}`).join('') : '';
  const area = ready ? `${line}L${x(DAYS - 1)},${y(0)}L${x(0)},${y(0)}Z` : '';
  const total = ready ? series.reduce((s, p) => s + (p.value ?? 0), 0) : null;

  const pick = (clientX) => {
    const r = wrapRef.current.getBoundingClientRect();
    const i = Math.round(((clientX - r.left - M.left) / innerW) * (DAYS - 1));
    setHover(Math.min(DAYS - 1, Math.max(0, i)));
  };

  const onKey = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const d = e.key === 'ArrowLeft' ? -1 : 1;
    setHover((h) => Math.min(DAYS - 1, Math.max(0, (h ?? DAYS - 1) + d)));
  };

  const hp = ready && hover != null ? series[hover] : null;

  return (
    <div className="views-chart">
      <div className="views-chart-head">
        <span className="views-chart-title">Daily page views</span>
        <span className="views-chart-sub">
          last {DAYS} days{total != null ? ` · ${total} total` : ''}
        </span>
      </div>

      <div ref={wrapRef} className="views-chart-plot">
        {ready ? (
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label={`Daily page views over the last ${DAYS} days, ${total} in total`}
            tabIndex={0}
            onPointerMove={(e) => pick(e.clientX)}
            onPointerLeave={() => setHover(null)}
            onKeyDown={onKey}
            onBlur={() => setHover(null)}
          >
            {ticks.map((t) => (
              <g key={t}>
                <line x1={M.left} x2={M.left + innerW} y1={y(t)} y2={y(t)} className="vc-grid" />
                <text x={M.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="vc-axis">
                  {Number.isInteger(t) ? t : t.toFixed(1)}
                </text>
              </g>
            ))}
            {[0, Math.floor((DAYS - 1) / 2), DAYS - 1].map((i) => (
              <text
                key={i}
                x={x(i)}
                y={HEIGHT - 8}
                textAnchor={i === 0 ? 'start' : i === DAYS - 1 ? 'end' : 'middle'}
                className="vc-axis"
              >
                {i === DAYS - 1 ? 'Today' : fmtDay(series[i].date)}
              </text>
            ))}

            <path d={area} className="vc-area" />
            <path d={line} className="vc-line" />

            {hp && (
              <g>
                <line x1={x(hover)} x2={x(hover)} y1={M.top} y2={M.top + innerH} className="vc-cross" />
                <circle cx={x(hover)} cy={y(hp.value)} r="5" className="vc-dot" />
              </g>
            )}
          </svg>
        ) : (
          <div className="views-chart-loading" style={{ height: HEIGHT }}>Loading…</div>
        )}

        {hp && (
          <div
            className="vc-tip"
            style={{
              left: Math.min(Math.max(x(hover), 60), width - 60),
              top: Math.max(y(hp.value) - 12, 0)
            }}
          >
            <strong>{hp.value ?? '—'}</strong>
            <span>{fmtDay(hp.date)}</span>
          </div>
        )}
      </div>

      {ready && (
        <table className="visually-hidden">
          <caption>Daily page views</caption>
          <thead>
            <tr><th scope="col">Date (UTC)</th><th scope="col">Views</th></tr>
          </thead>
          <tbody>
            {series.map((p) => (
              <tr key={p.date.toISOString()}><td>{fmtDay(p.date)}</td><td>{p.value ?? '—'}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewsChart;
