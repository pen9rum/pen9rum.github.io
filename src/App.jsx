import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import About from './components/About';
import Publications from './components/Publications';
import Experience from './components/Experience';
import Education from './components/Education';
import Service from './components/Service';
import Awards from './components/Awards';
import Contact from './components/Contact';
import { resumeData } from './data/resumeData';
import { useVisitStats } from './utils/engagement';
import './styles/styles.css';

const App = () => {
  const stats = useVisitStats();

  useEffect(() => {
    document.body.id = 'page-top';

    // Bootstrap 由 CDN 載入，等它就緒後再啟用 ScrollSpy
    let timer;
    const init = () => {
      if (!window.bootstrap) {
        timer = setTimeout(init, 100);
        return;
      }
      try {
        new window.bootstrap.ScrollSpy(document.body, {
          target: '#sideNav',
          rootMargin: '0px 0px -40%'
        });
      } catch (error) {
        console.log('ScrollSpy initialization failed:', error);
      }
    };
    init();

    // 平滑捲動 + 手機版點選後自動收合選單
    const onClick = (e) => {
      const trigger = e.target.closest('a.js-scroll-trigger, #sideNav .nav-link');
      const href = trigger && trigger.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = href === '#page-top' ? document.body : document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      const toggler = document.querySelector('.navbar-toggler');
      const menu = document.getElementById('navbarResponsive');
      if (toggler && menu && menu.classList.contains('show') && getComputedStyle(toggler).display !== 'none') {
        toggler.click();
      }
    };
    document.addEventListener('click', onClick);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div>
      <Navigation personal={resumeData.personal} navigation={resumeData.navigation} stats={stats} />

      <div className="container-fluid p-0">
        <About personal={resumeData.personal} news={resumeData.news} />
        <hr className="m-0" />
        <Publications />
        <hr className="m-0" />
        <Experience id="research" title="Research Experience" items={resumeData.research} />
        <hr className="m-0" />
        <Experience id="industry" title="Industry Experience" items={resumeData.industry} />
        <hr className="m-0" />
        <Education education={resumeData.education} />
        <hr className="m-0" />
        <Service teaching={resumeData.teaching} reviewerService={resumeData.reviewerService} />
        <hr className="m-0" />
        <Awards honors={resumeData.honors} hobbies={resumeData.personal.hobbies} />
        <hr className="m-0" />
        <Contact personal={resumeData.personal} stats={stats} />
      </div>
    </div>
  );
};

export default App;
