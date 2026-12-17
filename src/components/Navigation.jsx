import React from 'react';
import { formatCount } from '../utils/engagement';

const Navigation = ({ personal, navigation, stats }) => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">
    <a className="navbar-brand js-scroll-trigger" href="#page-top">
      <span className="d-block d-lg-none">{personal.firstName} {personal.lastName}</span>
      <span className="d-none d-lg-block">
        <img
          className="img-fluid img-profile rounded-circle mx-auto mb-2"
          src={personal.profileImage}
          alt={`${personal.firstName} ${personal.lastName}`}
        />
      </span>
    </a>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarResponsive"
      aria-controls="navbarResponsive"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarResponsive">
      <ul className="navbar-nav">
        {navigation.map((item) => (
          <li key={item.href} className="nav-item">
            <a className="nav-link js-scroll-trigger" href={item.href}>
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
    {typeof stats.views === 'number' && (
      <div className="nav-visits d-none d-lg-block" title="Page views / unique visitors">
        <i className="far fa-eye me-1"></i>
        {formatCount(stats.views)} {stats.views === 1 ? 'view' : 'views'} · {formatCount(stats.visitors)} {stats.visitors === 1 ? 'visitor' : 'visitors'}
      </div>
    )}
  </nav>
);

export default Navigation;
