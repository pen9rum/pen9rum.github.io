import React from 'react';

const ExperienceCard = ({ experience }) => {
  const titleStyle = {
    fontWeight: 600,
    color: '#212529',
    lineHeight: 1.4
  };

  const companyStyle = {
    fontSize: '0.95rem',
    color: '#6c757d'
  };

  const periodStyle = {
    fontSize: '0.9rem',
    fontStyle: 'italic',
    color: '#0d6efd'
  };

  const descriptionStyle = {
    fontSize: '0.95rem',
    lineHeight: 1.6,
    color: '#495057'
  };

  return (
    <div className="profile-card experience-card mb-4">
      <div className="row g-4 align-items-stretch">
        {/* 左側圖片（如果有的話） */}
        {experience.image && (
          <div className="col-md-3 col-sm-4">
            <div className="profile-card-media logo-media experience-image">
              <img
                src={experience.image}
                alt={experience.company}
              />
            </div>
          </div>
        )}

        {/* 右側內容 */}
        <div className={experience.image ? "col-md-9 col-sm-8" : "col-12"}>
          <div className="experience-content">
            {/* 職位標題 */}
            <h5 className="experience-title mb-2" style={titleStyle}>
              {experience.title}
            </h5>

            {/* 公司名稱 */}
            <p className="experience-company mb-1" style={companyStyle}>
              {experience.company}
            </p>

            {/* 工作期間 */}
            <p className="experience-period mb-2" style={periodStyle}>
              {experience.period}
            </p>

            {/* 工作描述 —— 讓 <br> / <a> 等 HTML 生效 */}
            <p
              className="experience-description mb-2"
              style={descriptionStyle}
              dangerouslySetInnerHTML={{ __html: experience.description }}
            />

            {experience.note && (
              <div className="mt-3">
                <span className="badge bg-info text-dark me-2">{experience.note}</span>
                {experience.link && (
                  <a href={experience.link} className="btn btn-sm btn-outline-primary js-scroll-trigger">
                    <i className="fas fa-arrow-down me-1"></i> View {experience.note}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
