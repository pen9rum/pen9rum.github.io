import React from 'react';
import ExperienceCard from './ExperienceCard';

const Experience = ({ experience }) => {
  const researchExperience = experience.filter((item) => item.type !== 'job');
  const jobExperience = experience.filter((item) => item.type === 'job');

  const sectionHeaderStyle = {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: 'rgb(53, 58, 63)',
    marginBottom: '1.5rem',
    marginTop: '2rem',
    borderBottom: '2px solid rgb(53, 58, 63)',
    paddingBottom: '0.5rem'
  };

  const introStyle = {
    fontSize: '1.02rem',
    lineHeight: 1.7,
    color: '#495057',
    maxWidth: '58rem'
  };

  return (
    <section className="resume-section" id="experience">
      <div className="resume-section-content">
        <h2 className="mb-5">Experience</h2>
        
        {/* Research Section */}
        <h3 style={sectionHeaderStyle}>Research</h3>
        <p
          className="mb-4"
          style={introStyle}
          dangerouslySetInnerHTML={{
            __html: `I have conducted research with <a href="https://homepage.iis.sinica.edu.tw/pages/tirongwu/" target="_blank" rel="noopener noreferrer">Prof. Ti-Rong Wu</a> at Academia Sinica, <a href="https://mis2.nccu.edu.tw/zh_tw/Faculty/Faculty_01/FANG-YU-33653605" target="_blank" rel="noopener noreferrer">Prof. Fang Yu</a> and <a href="https://dct.nccu.edu.tw/PageStaffing/Detail?fid=12733&id=5698" target="_blank" rel="noopener noreferrer">Prof. Lyn Chao-ling Chen</a> at NCCU, <a href="https://sites.google.com/site/matf0123/home" target="_blank" rel="noopener noreferrer">Prof. Tengfei Ma</a> at Stony Brook University, and <a href="https://homepage.iis.sinica.edu.tw/pages/hhhuang/vita_zh.html" target="_blank" rel="noopener noreferrer">Prof. Hen-Hsen Huang</a> at Academia Sinica, in collaboration with <a href="https://www.cs.cornell.edu/people/claire-cardie" target="_blank" rel="noopener noreferrer">Prof. Claire Cardie's group</a> at Cornell University.`
          }}
        />
        <div className="experience-list">
          {researchExperience.map((item, index) => (
            <ExperienceCard key={`research-${index}`} experience={item} />
          ))}
        </div>
        
        {/* Internship Section */}
        <h3 style={sectionHeaderStyle}>Job Experience</h3>
        <div className="experience-list">
          {jobExperience.map((item, index) => (
            <ExperienceCard key={`job-${index}`} experience={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
