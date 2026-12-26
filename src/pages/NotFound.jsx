import React from 'react';
import { Section, Btn, SectionHeading } from '../components/ui';

const NotFound = () => (
  <Section>
    <div className="py-10 text-center">
      <SectionHeading
        center
        eyebrow="404"
        title="We couldn't find that page"
        lead="The page you were looking for may have moved. Try the main sections below."
      />
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Btn to="/">Back to home</Btn>
        <Btn to="/services" variant="ghost">Services</Btn>
        <Btn to="/projects" variant="ghost">Projects</Btn>
        <Btn to="/contact" variant="ghost">Contact</Btn>
      </div>
    </div>
  </Section>
);

export default NotFound;
