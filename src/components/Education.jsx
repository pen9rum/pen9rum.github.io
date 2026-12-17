import React from 'react';
import { Entry, EntryList, SectionHeader } from './Entry';

const Education = ({ education }) => (
  <section className="resume-section" id="education">
    <div className="resume-section-content">
      <SectionHeader title="Education" />
      <EntryList>
        {education.map((e) => (
          <Entry key={e.school} tag={e.period}>
            <div className="entry-org">
              {e.image && <img className="entry-logo" src={e.image} alt="" loading="lazy" />}
              <h5 className="entry-title">{e.school}</h5>
            </div>
            <p className="entry-sub">{e.degree}</p>
            {e.field && <p className="entry-note">{e.field}</p>}
            <div className="entry-meta">
              {e.gpa && <span className="entry-chip is-accent">GPA {e.gpa}</span>}
              {e.description && <span className="entry-chip">{e.description}</span>}
              {e.links && e.links.website && (
                <a className="entry-link" href={e.links.website} target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-globe me-1"></i>Program
                </a>
              )}
            </div>
          </Entry>
        ))}
      </EntryList>
    </div>
  </section>
);

export default Education;
