import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead, Section, CtaBand } from '../components/ui';
import { ServiceCard } from '../components/blocks';
import { services } from '../data/services';
import { pillars } from '../data/site';

const PILLAR_LIST = Object.values(pillars);

const TABS = [
  { slug: null, label: 'All services', to: '/services' },
  ...PILLAR_LIST.map((p) => ({ slug: p.slug, label: p.name, to: `/services/${p.slug}` })),
];

// `pillarSlug` is supplied by the three static pillar routes in App.jsx.
const Services = ({ pillarSlug = null }) => {
  const pillar = pillarSlug ? PILLAR_LIST.find((p) => p.slug === pillarSlug) : null;

  const shown = pillar ? services.filter((s) => s.pillar === pillar.key) : services;

  return (
    <>
      <PageHead
        eyebrow="Services"
        title={pillar ? `${pillar.name} services` : 'Solutions across the full environmental value chain'}
        lead={
          pillar
            ? pillar.covers
            : 'Strategic, data-driven and implementation-ready services – from field diagnostics to recycling, infrastructure, digital systems and climate reporting. Choose a pillar or a service below.'
        }
        crumb={
          pillar ? (
            <>
              <Link to="/services" className="font-semibold text-brand-600 hover:underline">
                Services
              </Link>{' '}
              / {pillar.name}
            </>
          ) : (
            'Services'
          )
        }
      />

      <Section>
        <div className="mb-7 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const active = (t.slug ?? null) === (pillar?.slug ?? null);
            return (
              <Link
                key={t.label}
                to={t.to}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-brand-800 bg-brand-800 text-white'
                    : 'border-line bg-white text-[#2A3B34] hover:border-brand-600'
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </div>

        <p className="mb-5 text-sm text-muted">
          Showing {shown.length} of {services.length} services
          {pillar && ` in ${pillar.name}`}.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
};

export default Services;
