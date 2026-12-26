import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import { SEOContext, type SEOHeadData } from './components/SEO';
import { SITE_CONFIG } from './data/siteConfig';

export function render(url: string): { html: string; head: SEOHeadData } {
  let head: SEOHeadData = {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.mission,
    canonicalUrl: `${SITE_CONFIG.domain}/`,
    ogImageUrl: `${SITE_CONFIG.domain}/og-image.png`,
    noindex: false,
    breadcrumbs: [{ name: 'Home', url: `${SITE_CONFIG.domain}/` }],
  };

  const html = renderToString(
    <React.StrictMode>
      <SEOContext.Provider
        value={(data) => {
          head = data;
        }}
      >
        <StaticRouter location={url}>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<HomePage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="work" element={<WorkPage />} />
              <Route path="work/:slug" element={<ProjectDetailPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </StaticRouter>
      </SEOContext.Provider>
    </React.StrictMode>
  );

  return { html, head };
}
