/*
 * Build-time prerender for search engines.
 *
 * Runs after webpack. Renders the React app to static HTML and puts it inside
 * dist/index.html, so Google sees the full page content (name, UIUC, papers…)
 * without running JavaScript. Also writes structured data (JSON-LD Person),
 * robots.txt and sitemap.xml.
 */
const fs = require('fs');
const path = require('path');

require('@babel/register')({
  presets: ['@babel/preset-env', '@babel/preset-react'],
  extensions: ['.js', '.jsx'],
  ignore: [/node_modules/]
});
require.extensions['.css'] = () => {};

const React = require('react');
const { renderToString } = require('react-dom/server');
const App = require('../src/App').default;
const { resumeData } = require('../src/data/resumeData');
const { publications } = require('../src/data/publications');

const SITE = resumeData.site.url;
const dist = path.join(__dirname, '..', 'dist');
const indexPath = path.join(dist, 'index.html');

const { personal } = resumeData;
const fullName = `${personal.firstName} ${personal.lastName}`;
const sameAs = personal.socialLinks
  .map((l) => l.url)
  .filter((u) => /^https?:/.test(u));

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE,
  name: `${fullName} | UIUC`,
  mainEntity: {
    '@type': 'Person',
    name: fullName,
    alternateName: resumeData.site.alternateNames,
    url: SITE,
    image: `${SITE}${personal.profileImage}`,
    email: `mailto:${personal.email}`,
    jobTitle: 'Graduate Research Assistant',
    description: resumeData.site.description,
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Illinois Urbana-Champaign',
      sameAs: 'https://illinois.edu/'
    },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'University of Illinois Urbana-Champaign' },
      { '@type': 'CollegeOrUniversity', name: 'National Chengchi University' }
    ],
    knowsAbout: resumeData.site.keywords,
    sameAs
  },
  hasPart: publications
    .filter((p) => p.links && p.links.pdf)
    .slice(0, 20)
    .map((p) => ({
      '@type': 'ScholarlyArticle',
      headline: p.title,
      url: p.links.pdf,
      datePublished: p.year ? String(p.year) : undefined,
      author: { '@type': 'Person', name: fullName }
    }))
};

const appHtml = renderToString(React.createElement(App));
let html = fs.readFileSync(indexPath, 'utf8');

if (!html.includes('<div id="root"></div>')) {
  throw new Error('prerender: <div id="root"></div> not found in dist/index.html');
}
html = html
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  .replace(
    '</head>',
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script></head>`
  );
fs.writeFileSync(indexPath, html);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
</urlset>
`
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);

console.log(`prerender: ${Math.round(appHtml.length / 1024)} KB of HTML, sitemap.xml, robots.txt`);
