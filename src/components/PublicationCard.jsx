import React from 'react';

const PublicationCard = ({ publication }) => {
  const titleStyle = {
    fontWeight: 600,
    color: '#212529',
    lineHeight: 1.4
  };

  const venueStyle = {
    fontSize: '0.9rem',
    fontStyle: 'italic'
  };

  const badgeStyle = {
    fontSize: '0.75rem'
  };

  return (
    <div
      id={publication.id}
      className="profile-card publication-card mb-4"
    >
      <div className="row g-4 align-items-stretch">
        <div className="col-md-3 col-sm-4">
          <div className="profile-card-media publication-media">
            <img
              src={publication.image}
              alt={publication.title}
            />
          </div>
        </div>

        <div className="col-md-9 col-sm-8">
          <h5 className="mb-2" style={titleStyle}>{publication.title}</h5>

          <p className="mb-2" style={venueStyle}>
            In <span className="text-primary">{publication.venue}</span>
          </p>

          {publication.status && (
            <span
              className={`badge ${
                publication.status === 'Accepted'
                  ? 'bg-success'
                  : publication.status === 'Preprint'
                    ? 'bg-info text-dark'
                    : 'bg-warning'
              } mb-2`}
              style={badgeStyle}
            >
              {publication.status}
            </span>
          )}

          {publication.links && (
            <div className="publication-links mt-2">
              {publication.links.pdf && (
                <a
                  href={publication.links.pdf}
                  className="btn btn-sm btn-outline-primary me-2 mb-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-file-pdf me-1"></i> PDF
                </a>
              )}

              {publication.links.code && (
                <a
                  href={publication.links.code}
                  className="btn btn-sm btn-outline-secondary me-2 mb-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-github me-1"></i> Code
                </a>
              )}

              {publication.links.abstract && (
                <a
                  href={publication.links.abstract}
                  className="btn btn-sm btn-outline-info me-2 mb-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-align-left me-1"></i> Abstract
                </a>
              )}

              {publication.links.video && (
                <a
                  href={publication.links.video}
                  className="btn btn-sm btn-outline-danger me-2 mb-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-video me-1"></i> Video
                </a>
              )}

              {/* Promptfoo */}
              {publication.links.promptfoo && (
                <a
                  href={publication.links.promptfoo}
                  className="btn btn-sm btn-outline-dark me-2 mb-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View in Promptfoo LM Security Database"
                >
                  <i className="fas fa-shield-alt me-1"></i> Promptfoo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicationCard;
