/* eslint-disable react-refresh/only-export-components -- entry file, never hot-reloaded */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { certifications, education, experience, personalInfo, skillGroups } from './data/portfolio';

const SITE = 'https://devforges.com/';
const LINKEDIN = `https://www.linkedin.com/in/${personalInfo.linkedin}`;
const GITHUB = `https://github.com/${personalInfo.github}`;

/** Facts about you in the schema.org format search engines read. Built from portfolio.ts. */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: 'DevForges', inLanguage: 'en' },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}#page`,
      url: SITE,
      isPartOf: { '@id': `${SITE}#website` },
      mainEntity: { '@id': `${SITE}#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE}#person`,
      name: personalInfo.name,
      url: SITE,
      image: `${SITE}Ravi.jpeg`,
      jobTitle: personalInfo.title,
      description: personalInfo.summary,
      worksFor: { '@type': 'Organization', name: experience[0].company },
      alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
      hasCredential: certifications.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.name,
        recognizedBy: { '@type': 'Organization', name: c.issuer },
      })),
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      knowsAbout: skillGroups
        .filter((g) => g.category === 'Programming' || g.category === 'AI / GenAI')
        .flatMap((g) => g.items),
      sameAs: [LINKEDIN, GITHUB],
    },
  ],
};

export const render = () => ({
  html: renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
  // "<" is escaped so no text can close the script tag early.
  head: `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
});
