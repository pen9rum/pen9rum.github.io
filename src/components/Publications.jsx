import React, { useMemo, useState } from 'react';
import PublicationCard from './PublicationCard';
import { SectionHeader } from './Entry';
import {
  publications,
  publicationTopics,
  scholarMeta,
  isSelected,
  topicSlug
} from '../data/publications';

const ALL = 'All';
const SELECTED = 'Selected';

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
      })
    : '—';

const filterBy = (tab) => {
  if (tab === ALL) return publications;
  if (tab === SELECTED) return publications.filter(isSelected);
  return publications.filter((p) => p.topics.includes(tab));
};

// 依年份分組（新論文會自動出現在對應年份的最上方）
const groupByYear = (list) => {
  const groups = new Map();
  list.forEach((p) => {
    const y = p.year || 'Other';
    if (!groups.has(y)) groups.set(y, []);
    groups.get(y).push(p);
  });
  groups.forEach((items) => items.sort((a, b) => Number(b.isNew) - Number(a.isNew)));
  return [...groups.entries()];
};

const Publications = () => {
  const [active, setActive] = useState(ALL);
  const tabs = [ALL, SELECTED, ...publicationTopics];
  const groups = useMemo(() => groupByYear(filterBy(active)), [active]);

  const { metrics } = scholarMeta;

  return (
    <section className="resume-section" id="publications">
      <div className="resume-section-content">
        <SectionHeader
          title="Publications"
          aside={(
            <a className="section-aside" href={scholarMeta.profileUrl} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-google-scholar me-1"></i>Google Scholar
            </a>
          )}
        />

        <div className="stat-line">
          <div><strong>{metrics.citations ?? '—'}</strong><span>citations</span></div>
          <div><strong>{metrics.hIndex ?? '—'}</strong><span>h-index</span></div>
          <div><strong>{metrics.i10Index ?? '—'}</strong><span>i10-index</span></div>
          {metrics.alphaxivCitations != null && (
            <div><strong>{metrics.alphaxivCitations}</strong><span>alphaXiv citations</span></div>
          )}
        </div>
        <p className="sync-note">
          Auto-synced · Google Scholar updated {formatDate(scholarMeta.updatedAt)} · alphaXiv updated{' '}
          {formatDate(scholarMeta.alphaxivUpdatedAt || scholarMeta.updatedAt)}
        </p>

        <div className="pub-tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active === tab}
              className={`pub-tab ${active === tab ? 'is-active' : ''}`}
              onClick={() => setActive(tab)}
            >
              {publicationTopics.includes(tab) && (
                <span className={`pub-tab-dot topic-${topicSlug(tab)}`} aria-hidden="true" />
              )}
              {tab}
              <span className="pub-tab-count">{filterBy(tab).length}</span>
            </button>
          ))}
        </div>

        {groups.map(([year, items]) => (
          <div key={year} className="pub-year-group">
            <div className="pub-year">{year}</div>
            <div className="pub-list">
              {items.map((p) => (
                <PublicationCard key={p.title} publication={p} activeTopic={active} onTopic={setActive} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Publications;
