import React from 'react';
import { Entry, EntryList, SectionHeader } from './Entry';

const Service = ({ teaching, reviewerService }) => (
  <section className="resume-section" id="service">
    <div className="resume-section-content">
      <SectionHeader title="Teaching & Service" />

      <h3 className="subsection-title">Teaching &amp; Leadership</h3>
      <EntryList>
        {teaching.map((t) => (
          <Entry key={t.role} tag={t.period}>
            <h5 className="entry-title">{t.role}</h5>
            <p className="entry-sub">{t.org}</p>
            <p className="entry-text" dangerouslySetInnerHTML={{ __html: t.detail }} />
          </Entry>
        ))}
      </EntryList>

      <h3 className="subsection-title">Reviewer</h3>
      <EntryList>
        {reviewerService.map((s) => (
          <Entry key={`${s.conference}-${s.title}`} tag={s.conference} tagStyle="box" accent={s.outstanding}>
            <h5 className="entry-title entry-title-sm">{s.title}</h5>
            <div className="entry-meta">
              {s.outstanding && <span className="entry-chip is-accent">Outstanding Reviewer</span>}
              {s.website && (
                <a className="entry-link" href={s.website} target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-globe me-1"></i>Website
                </a>
              )}
              {s.conferencePage && (
                <a className="entry-link" href={s.conferencePage} target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-external-link-alt me-1"></i>Venue page
                </a>
              )}
            </div>
          </Entry>
        ))}
      </EntryList>
    </div>
  </section>
);

export default Service;
