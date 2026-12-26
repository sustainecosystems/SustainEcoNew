import React from 'react';
import Img from './Img';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Building, Calendar, FileCheck } from 'lucide-react';
import { icon } from './icons';
import AnimatedCounter from './AnimatedCounter';
import { Wrap, Eyebrow, Card, IconBadge, More, Pill } from './ui';
import { pillars, trustedBy, workflow, policyChips } from '../data/site';
import { impactStats, statsNote, sdgs } from '../data/impact';

/* ---------- Service card and tile ---------- */

export const ServiceCard = ({ service }) => {
  const Icon = icon(service.icon);
  return (
    <Card to={`/services/${service.slug}`} className="flex flex-col">
      <Pill pillar={service.pillar} pillars={pillars} />
      <IconBadge icon={Icon} />
      <h3 className="mb-2 text-[19px] font-bold leading-[1.3] text-ink">{service.name}</h3>
      <p className="text-[15px] text-muted">{service.headline}</p>
      <More />
    </Card>
  );
};

export const ServiceTile = ({ service }) => {
  const Icon = icon(service.icon);
  return (
    <Link
      to={`/services/${service.slug}`}
      className="flex items-center gap-3 rounded-xl border border-line bg-white p-[18px] text-[14.5px] font-semibold transition-colors hover:border-brand-600 hover:text-brand-800"
    >
      <Icon size={22} className="shrink-0 text-brand-600" aria-hidden="true" />
      {service.name}
    </Link>
  );
};

/* ---------- Project card ---------- */

export const ProjectCard = ({ project }) => (
  <Link
    to={`/projects/${project.slug}`}
    className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-white transition duration-200 hover:shadow-[0_12px_30px_rgba(15,90,71,0.1)]"
  >
    <Img
      src={project.image}
      alt=""
      className="h-[170px] w-full border-b border-line object-cover"
    />
    <div className="flex flex-1 flex-col gap-2 p-5">
      <div className="text-[11.5px] font-bold uppercase tracking-[1px] text-brand-600">
        {project.tags.join(' · ')}
      </div>
      <h3 className="text-[19px] font-bold leading-[1.3] text-ink">{project.title}</h3>
      <p className="text-sm text-muted">{project.description}</p>
      <div className="mt-auto flex flex-col gap-1 border-t border-line pt-2.5 text-[13px] text-[#40564B]">
        {project.location && (
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-brand-600" aria-hidden="true" />
            {project.location}
          </span>
        )}
        {project.client && (
          <span className="flex items-center gap-1.5">
            <Building size={14} className="text-brand-600" aria-hidden="true" />
            {project.client}
          </span>
        )}
        {project.period && (
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-brand-600" aria-hidden="true" />
            {project.period}
          </span>
        )}
      </div>
    </div>
  </Link>
);

/* ---------- Trust strip (Home SECTION 2) ---------- */

export const TrustStrip = () => (
  <div className="border-b border-line py-8">
    <Wrap>
      <p className="mb-4 text-center text-[13px] font-semibold uppercase tracking-[1px] text-muted">
        Trusted by government, industry and development partners
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {trustedBy.map((name) => (
          <span
            key={name}
            className="rounded-[10px] border border-line bg-brand-50 px-4 py-2.5 text-[13px] font-semibold text-[#40564B]"
          >
            {name}
          </span>
        ))}
      </div>
    </Wrap>
  </div>
);

/* ---------- How we work (Home SECTION 6) ---------- */

export const Workflow = () => (
  <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
    {workflow.map(([title, text], i) => (
      <div key={title} className="rounded-[14px] border border-line bg-white p-[22px]">
        <span className="mb-3 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-brand-800 font-semibold text-white">
          {i + 1}
        </span>
        <h3 className="mb-2 text-[19px] font-bold leading-[1.3] text-ink">{title}</h3>
        <p className="text-sm text-muted">{text}</p>
      </div>
    ))}
  </div>
);

/* ---------- Impact numbers band (Home SECTION 7 + Impact page) ---------- */

export const StatsBand = () => (
  <section className="bg-brand-800 py-14 text-white">
    <Wrap>
      <div className="grid gap-5 text-center sm:grid-cols-2 lg:grid-cols-4">
        {impactStats.map((s) => (
          <div key={s.label}>
            <div className="text-[44px] font-bold leading-none text-brand-400">
              {s.suffix === ' + 2' ? (
                <>
                  <AnimatedCounter end={s.value} /> + 2
                </>
              ) : (
                <AnimatedCounter end={s.value} suffix={s.suffix} />
              )}
            </div>
            <div className="mt-2 text-[14.5px] text-[#D6EBE1]">{s.label}</div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-xs text-[#B9D7C8]">{statsNote}</p>
    </Wrap>
  </section>
);

/* ---------- Policy chips (Home SECTION 10) ---------- */

export const PolicyChips = () => (
  <div className="mt-6 flex flex-wrap justify-center gap-2.5">
    {policyChips.map((label) => (
      <Link
        key={label}
        to="/impact#policy"
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-brand-800 transition-colors hover:border-brand-600"
      >
        <FileCheck size={15} aria-hidden="true" />
        {label}
      </Link>
    ))}
  </div>
);

/* ---------- SDG strip (Home SECTION 11 + Impact page) ---------- */

export const SdgStrip = ({ showHow = false }) => (
  <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
    {sdgs.map((s) => (
      <div
        key={s.n}
        style={{ backgroundColor: s.color }}
        className="min-h-[96px] rounded-[10px] p-3 text-left text-xs font-semibold leading-[1.3] text-white"
      >
        <span className="block text-2xl">{s.n}</span>
        {s.name}
        {showHow && <span className="mt-1.5 block font-normal opacity-95">{s.how}</span>}
      </div>
    ))}
  </div>
);

/* ---------- Section header with a trailing link ---------- */

export const HeaderWithLink = ({ eyebrow, title, to, linkLabel }) => (
  <div className="flex flex-wrap items-end justify-between gap-5">
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.2] tracking-[-0.5px] text-ink">
        {title}
      </h2>
    </div>
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-brand-600 px-5 py-3 text-[15px] font-semibold text-brand-800 transition-colors hover:bg-brand-100"
    >
      {linkLabel} <ArrowRight size={18} aria-hidden="true" />
    </Link>
  </div>
);
