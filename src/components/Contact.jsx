import React from 'react';
import BookingButton from './BookingButton';
import ViewsChart from './ViewsChart';
import { SectionHeader } from './Entry';
import { formatCount } from '../utils/engagement';

const ratio = (a, b, pct) => {
  if (typeof a !== 'number' || !b) return '—';
  return pct ? `${((a / b) * 100).toFixed(1)}%` : (a / b).toFixed(1);
};

const Contact = ({ personal, stats }) => (
  <section className="resume-section" id="contact">
    <div className="resume-section-content">
      <SectionHeader title="Contact" />
      <p className="about-bio">
        I&apos;m always happy to talk about LLM agents, multi-agent systems, information seeking,
        and trustworthy AI. Feel free to book a time that works for you first; if it doesn&apos;t fit my
        schedule, I&apos;ll get back to you to find another one. You can also email me at{' '}
        <a href={`mailto:${personal.email}`}>{personal.email}</a>.
      </p>
      <div className="about-actions">
        <BookingButton className="btn btn-primary" />
        <a className="btn btn-outline-dark" href={`mailto:${personal.email}?subject=Collaboration`}>
          <i className="far fa-envelope me-2"></i>Email
        </a>
      </div>

      <h3 className="subsection-title">Site statistics</h3>
      <div className="stat-line">
        <div><strong>{formatCount(stats.views)}</strong><span>page views</span></div>
        <div><strong>{formatCount(stats.visitors)}</strong><span>unique visitors</span></div>
        <div><strong>{ratio(stats.views, stats.visitors)}</strong><span>views / visitor</span></div>
        <div><strong>{ratio(stats.bookingClicks, stats.visitors, true)}</strong><span>booking click rate</span></div>
      </div>
      <ViewsChart />
    </div>
  </section>
);

export default Contact;
