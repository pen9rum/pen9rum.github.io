import React from 'react';
import BookingButton from './BookingButton';
import { Entry, EntryList } from './Entry';

const About = ({ personal, news }) => (
  <section className="resume-section" id="about">
    <div className="resume-section-content">
      <h1 className="mb-0">
        {personal.firstName} <span className="text-primary">{personal.lastName}</span>
      </h1>
      <div className="subheading mb-2">{personal.tagline}</div>
      <div className="about-contact mb-4">
        <span><i className="fas fa-map-marker-alt me-1"></i>{personal.address}</span>
        <a href={`mailto:${personal.email}`}><i className="far fa-envelope me-1"></i>{personal.email}</a>
      </div>

      <p className="about-bio" dangerouslySetInnerHTML={{ __html: personal.description }} />

      <div className="about-actions">
        <BookingButton className="btn btn-primary" />
        <div className="about-links">
          {personal.socialLinks.map((link) => (
            <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer" title={link.platform}>
              <i className={`${link.icon} me-1`}></i>{link.platform}
            </a>
          ))}
        </div>
      </div>

      {news && news.length > 0 && (
        <>
          <h3 className="subsection-title">News</h3>
          <EntryList>
            {news.map((item, i) => (
              <Entry key={i} tag={item.date}>
                <p className="entry-text" dangerouslySetInnerHTML={{ __html: item.content }} />
              </Entry>
            ))}
          </EntryList>
        </>
      )}
    </div>
  </section>
);

export default About;
