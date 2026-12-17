import React from 'react';
import { Entry, EntryList, SectionHeader } from './Entry';

const Experience = ({ id, title, items }) => (
  <section className="resume-section" id={id}>
    <div className="resume-section-content">
      <SectionHeader title={title} />
      <EntryList>
        {items.map((e, i) => (
          <Entry key={i} tag={e.period}>
            <div className="entry-org">
              {e.image && <img className="entry-logo" src={e.image} alt="" loading="lazy" />}
              <h5 className="entry-title">{e.company}</h5>
            </div>
            <p className="entry-sub">{e.title}</p>
            {(e.advisor || e.focus) && (
              <p className="entry-note">
                {e.advisor && (
                  <>Advisor: <span dangerouslySetInnerHTML={{ __html: e.advisor }} /></>
                )}
                {e.advisor && e.focus && ' · '}
                {e.focus && <span dangerouslySetInnerHTML={{ __html: e.focus }} />}
              </p>
            )}
            {e.bullets && (
              <ul className="entry-bullets">
                {e.bullets.map((b, j) => <li key={j} dangerouslySetInnerHTML={{ __html: b }} />)}
              </ul>
            )}
          </Entry>
        ))}
      </EntryList>
    </div>
  </section>
);

export default Experience;
