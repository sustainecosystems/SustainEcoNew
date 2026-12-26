import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import WhoWeServe from './pages/WhoWeServe';
import AudienceDetail from './pages/AudienceDetail';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Impact from './pages/Impact';
import Insights from './pages/Insights';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Disclaimer from './pages/Disclaimer';
import NotFound from './pages/NotFound';

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />

      {/* Pillar pages are static segments, so React Router ranks them above
          the dynamic service slug below — no collision. */}
      <Route path="/services" element={<Services />} />
      <Route path="/services/environmental" element={<Services pillarSlug="environmental" />} />
      <Route path="/services/social" element={<Services pillarSlug="social" />} />
      <Route path="/services/economic-technology" element={<Services pillarSlug="economic-technology" />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />

      <Route path="/who-we-serve" element={<WhoWeServe />} />
      <Route path="/who-we-serve/:slug" element={<AudienceDetail />} />

      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />

      <Route path="/impact" element={<Impact />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/insights/:tab" element={<Insights />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="/terms-of-use" element={<Navigate to="/terms-of-service" replace />} />
      <Route path="/disclaimer" element={<Disclaimer />} />

      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
