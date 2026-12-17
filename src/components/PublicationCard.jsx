import React from 'react';
import { highlightAuthor, topicSlug } from '../data/publications';

// 左側會議標籤：正式錄取顯示簡短會議名（COLM 2026），否則 arXiv / Manuscript
const venueTag = (p) => {
  if (p.status === 'Accepted' || p.status === 'Published') {
    const m = (p.venue || '').match(/\b([A-Z][A-Za-z-]*[A-Z][A-Za-z-]* \d{4})\b/);
    return m ? m[1] : (p.venue || '').split(/[(,·]/)[0].trim();
  }
  return p.status === 'Manuscript' ? 'Manuscript' : 'arXiv';
};

const LINKS = [
  { key: 'pdf', label: 'Paper', icon: 'far fa-file-alt' },
  { key: 'code', label: 'Code', icon: 'fab fa-github' },
  { key: 'promptfoo', label: 'Promptfoo', icon: 'fas fa-shield-alt' },
  { key: 'video', label: 'Video', icon: 'fas fa-video' },
  { key: 'scholar', label: 'Scholar', icon: 'fab fa-google-scholar' }
];

const PublicationCard = ({ publication: p, activeTopic, onTopic }) => {
  const accepted = p.status === 'Accepted' || p.status === 'Published';
  const mainLink = p.links && (p.links.pdf || p.links.scholar);
  const links = LINKS.filter((l) => p.links && p.links[l.key]);

  return (
    <article id={p.id} className="pub-item">
      <div className={`pub-venue ${accepted ? 'is-accepted' : ''}`}>{venueTag(p)}</div>

      <div className="pub-body">
        <h5 className="pub-title">
          {mainLink ? (
            <a href={mainLink} target="_blank" rel="noopener noreferrer">{p.title}</a>
          ) : (
            p.title
          )}
          {p.isNew && <span className="pub-new">New</span>}
        </h5>

        {p.topics && p.topics.length > 0 && (
          <div className="pub-topics">
            {p.topics.map((t) => (
              <button
                key={t}
                type="button"
                className={`pub-topic topic-${topicSlug(t)} ${activeTopic === t ? 'is-active' : ''}`}
                onClick={() => onTopic && onTopic(t)}
                title={`Show all ${t} papers`}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        {p.authors && (
          <p className="pub-authors" dangerouslySetInnerHTML={{ __html: highlightAuthor(p.authors) }} />
        )}

        {accepted && p.venue && p.venue !== venueTag(p) && <p className="pub-venue-full">{p.venue}</p>}

        <div className="pub-meta">
          {p.role && <span className="pub-chip pub-chip-role">{p.role}</span>}
          {typeof p.citations === 'number' && p.citations > 0 && (
            <span className="pub-chip">Cited by {p.citations}</span>
          )}
          {links.map((l) => (
            <a key={l.key} className="pub-link" href={p.links[l.key]} target="_blank" rel="noopener noreferrer">
              <i className={`${l.icon} me-1`}></i>{l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

export default PublicationCard;
