import React from 'react';

// 全站共用的條目版型：左側一欄標籤（日期 / 會議 / 分類），右側內容。
// tagStyle: 'text'（日期，純文字）或 'box'（會議、分類，小方框）
export const Entry = ({ tag, tagStyle = 'text', accent = false, id, children }) => (
  <article className="entry" id={id}>
    <div className={`entry-tag entry-tag-${tagStyle} ${accent ? 'is-accent' : ''}`}>{tag}</div>
    <div className="entry-body">{children}</div>
  </article>
);

export const EntryList = ({ children }) => <div className="entry-list">{children}</div>;

export const SectionHeader = ({ title, aside }) => (
  <div className="section-head">
    <h2>{title}</h2>
    {aside}
  </div>
);
