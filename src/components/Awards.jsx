import React from 'react';
import { Entry, EntryList, SectionHeader } from './Entry';

const Awards = ({ honors }) => (
  <section className="resume-section" id="honors">
    <div className="resume-section-content">
      <SectionHeader title="Honors & Awards" />
      <EntryList>
        {honors.map((g) => (
          <Entry key={g.group} tag={g.group}>
            <ul className="entry-bullets entry-bullets-plain">
              {g.items.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
            </ul>
          </Entry>
        ))}
      </EntryList>
    </div>
  </section>
);

export default Awards;
