import React, { useState } from 'react';
import BookingButton from './BookingButton';
import { Entry, EntryList } from './Entry';
import { scholarMeta } from '../data/publications';

// 新聞顯示規則：只列出 18 個月內的（pinned: true 的永遠保留），
// 預設顯示最新 NEWS_SHOWN 則，其餘收在「Show all news」後面。
const NEWS_SHOWN = 5;
const NEWS_MAX_AGE_MONTHS = 18;
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// "Oct. 2026" → 2026/10；只有年份 "2026" 時當作該年年底，避免太早被隱藏
const newsDate = (label) => {
  const year = Number((label.match(/\d{4}/) || [])[0]);
  if (!year) return null;
  const m = MONTHS.indexOf(label.trim().slice(0, 3).toLowerCase());
  return new Date(year, m >= 0 ? m : 11, 1);
};

const visibleNews = (news) => {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - NEWS_MAX_AGE_MONTHS);
  return news.filter((n) => {
    const d = newsDate(n.date);
    return n.pinned || !d || d >= cutoff;
  });
};

const About = ({ personal, news }) => {
  const { metrics } = scholarMeta;
  const [showAllNews, setShowAllNews] = useState(false);
  const recentNews = visibleNews(news || []);
  const shownNews = showAllNews ? recentNews : recentNews.slice(0, NEWS_SHOWN);

  return (
    <section className="resume-section" id="about">
      <div className="resume-section-content">
        <div className="about-hero">
          <div className="about-main">
            <h1 className="mb-0">
              {personal.firstName} <span className="text-primary">{personal.lastName}</span>
            </h1>
            <div className="subheading mb-2">{personal.tagline}</div>
            <div className="about-contact mb-4">
              <span><i className="fas fa-map-marker-alt me-1"></i>{personal.address}</span>
              <a href={`mailto:${personal.email}`}><i className="far fa-envelope me-1"></i>{personal.email}</a>
            </div>

            <p className="about-bio" dangerouslySetInnerHTML={{ __html: personal.description }} />

            <div className="about-links">
              {personal.socialLinks.map((link) => (
                <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer" title={link.platform}>
                  <i className={`${link.icon} me-1`}></i>{link.platform}
                </a>
              ))}
            </div>
          </div>

          <aside className="about-glance">
            <div className="glance-label">Currently</div>
            <div className="glance-title">M.S. in Computer Science</div>
            <div className="glance-sub">University of Illinois Urbana-Champaign · Graduate Research Assistant</div>

            <div className="glance-stats">
              <a href={scholarMeta.profileUrl} target="_blank" rel="noopener noreferrer">
                <strong>{metrics.citations ?? '—'}</strong><span>citations</span>
              </a>
              <a href={scholarMeta.profileUrl} target="_blank" rel="noopener noreferrer">
                <strong>{metrics.hIndex ?? '—'}</strong><span>h-index</span>
              </a>
              <a href={scholarMeta.profileUrl} target="_blank" rel="noopener noreferrer">
                <strong>{metrics.i10Index ?? '—'}</strong><span>i10-index</span>
              </a>
              <a href="#publications" className="js-scroll-trigger">
                <strong>{metrics.alphaxivCitations ?? '—'}</strong><span>alphaXiv citations</span>
              </a>
            </div>

            <div className="glance-label mt-3">Open to collaboration</div>
            <BookingButton className="btn btn-primary w-100" label="Book a Meeting" />
            <p className="glance-note">
              Feel free to book a slot first. If the time doesn&apos;t work for me, I&apos;ll reach out to find another one.
            </p>
          </aside>
        </div>

        {recentNews.length > 0 && (
          <>
            <h3 className="subsection-title">News</h3>
            <EntryList>
              {shownNews.map((item, i) => (
                <Entry key={i} tag={item.date}>
                  <p className="entry-text" dangerouslySetInnerHTML={{ __html: item.content }} />
                </Entry>
              ))}
            </EntryList>
            {recentNews.length > NEWS_SHOWN && (
              <button
                type="button"
                className="news-toggle"
                aria-expanded={showAllNews}
                onClick={() => setShowAllNews((v) => !v)}
              >
                {showAllNews ? 'Show less' : `Show all news (${recentNews.length})`}
                <i className={`fas fa-chevron-${showAllNews ? 'up' : 'down'} ms-2`}></i>
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default About;
