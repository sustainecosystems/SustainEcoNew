import React from 'react';
import Img from '../components/Img';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck, Recycle, Users, Cpu, Quote } from 'lucide-react';
import { Wrap, Section, Eyebrow, Lead, SectionHeading, Btn, Card, IconBadge, More, CtaBand } from '../components/ui';
import {
  TrustStrip,
  Workflow,
  StatsBand,
  PolicyChips,
  SdgStrip,
  ServiceTile,
  ProjectCard,
  HeaderWithLink,
} from '../components/blocks';
import { company, heroMessages, pillars, whyUs } from '../data/site';
import { services, getService, glanceSlugs } from '../data/services';
import { featuredProjects } from '../data/projects';
import { newsItems } from '../data/insights';

const heroImg = new URL('../assets/images/Building Resilient, Sustainable Futures.jpeg', import.meta.url).href;
const welcomeImg = new URL('../assets/images/Collaborating For a Greener India.jpeg', import.meta.url).href;

const PILLAR_ICONS = { A: Recycle, B: Users, C: Cpu };

const Home = () => (
  <>
    {/* SECTION 1 — HERO BANNER */}
    <div className="bg-brand-hero overflow-hidden pb-20 pt-16 text-white sm:pt-[90px] sm:pb-[110px]">
      <Wrap>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Eyebrow className="text-brand-300">Environmental solutions · India</Eyebrow>
            <h1 className="text-[clamp(34px,5vw,56px)] font-bold leading-[1.1] tracking-[-1px]">
              {company.tagline}
            </h1>
            <p className="mt-4 max-w-[720px] text-[18px] text-[#D6EBE1]">
              SustainEco plans, builds and runs environmental solutions for governments,
              businesses and communities – from waste diagnostics and recycling to digital
              monitoring, climate and ESG.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Btn to="/services" variant="lime">
                Explore Our Services <ArrowRight size={18} aria-hidden="true" />
              </Btn>
              <Btn to="/contact" variant="onDark">
                Partner With Us
              </Btn>
            </div>
            <div className="mt-7 flex flex-col gap-2.5">
              {heroMessages.map((m) => (
                <div key={m} className="flex items-start gap-2.5 text-[14.5px] text-[#CFE6DA]">
                  <CircleCheck size={18} className="mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />
                  {m}
                </div>
              ))}
            </div>
          </div>
          <Img
            src={heroImg}
            alt="SustainEco field team at work on a waste management site"
            className="min-h-[300px] w-full rounded-[14px] object-cover shadow-2xl sm:min-h-[380px]"
          />
        </div>
      </Wrap>
    </div>

    {/* SECTION 2 — TRUST STRIP */}
    <TrustStrip />

    {/* SECTION 3 — WELCOME / WHO WE ARE */}
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Eyebrow>Welcome</Eyebrow>
          <h2 className="mb-3.5 text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.2] tracking-[-0.5px] text-ink">
            A message to our partners
          </h2>
          <p className="text-[17px] text-muted">
            SustainEco Systems and Services is an environmental solutions company working across
            waste management, circular economy, climate change, ESG, natural resources and social
            development. We believe lasting environmental progress needs three things: sound
            evidence, practical systems and committed partnership.
          </p>
          <p className="mt-4 text-[17px] text-muted">
            Whether you want to strengthen municipal waste and sanitation services, meet your EPR
            and ESG obligations, prepare a project for funding, or set up a recycling facility, our
            team works alongside you from the first site visit to day-to-day operations.
          </p>
          <Btn to="/about" variant="ghost" className="mt-6">
            About SustainEco <ArrowRight size={18} aria-hidden="true" />
          </Btn>
        </div>
        <Img
          src={welcomeImg}
          alt="Community engagement during a SustainEco programme"
          className="h-full max-h-[380px] w-full rounded-[14px] object-cover"
        />
      </div>
    </Section>

    {/* SECTION 4 — WHAT WE DO (THREE PILLARS) */}
    <Section tinted>
      <SectionHeading
        center
        eyebrow="What we do"
        title="One partner, from plan to performance"
        lead="Every service sits in one of three pillars, so you get environmental, social and economic outcomes together."
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {Object.values(pillars).map((p) => {
          const Icon = PILLAR_ICONS[p.key];
          return (
            <Card key={p.key} to={`/services/${p.slug}`} className="flex flex-col">
              <IconBadge icon={Icon} />
              <h3 className="mb-2 text-[19px] font-bold leading-[1.3] text-ink">{p.label}</h3>
              <p className="text-[15px] text-muted">{p.home}</p>
              <More>Explore</More>
            </Card>
          );
        })}
      </div>
    </Section>

    {/* SECTION 5 — SERVICES AT A GLANCE */}
    <Section>
      <SectionHeading
        center
        eyebrow="Services at a glance"
        title="Solutions across the environmental value chain"
      />
      <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {glanceSlugs.map((slug) => (
          <ServiceTile key={slug} service={getService(slug)} />
        ))}
      </div>
      <div className="mt-7 text-center">
        <Btn to="/services" variant="ghost">
          View all {services.length} services
        </Btn>
      </div>
    </Section>

    {/* SECTION 6 — HOW WE WORK */}
    <Section tinted>
      <SectionHeading
        center
        eyebrow="How we work"
        title="Diagnose. Design. Deliver. Digitise. Demonstrate."
      />
      <Workflow />
    </Section>

    {/* SECTION 7 — IMPACT NUMBERS */}
    <StatsBand />

    {/* SECTION 8 — FEATURED PROJECTS */}
    <Section>
      <HeaderWithLink
        eyebrow="Featured projects"
        title="Recent work on the ground"
        to="/projects"
        linkLabel="View all projects"
      />
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProjects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>

    {/* SECTION 9 — WHY SUSTAINECO */}
    <Section tinted>
      <SectionHeading center eyebrow="Why SustainEco" title="What sets us apart" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.map(([title, text]) => (
          <Card key={title}>
            <h3 className="mb-2 text-[19px] font-bold leading-[1.3] text-ink">{title}</h3>
            <p className="text-[15px] text-muted">{text}</p>
          </Card>
        ))}
      </div>
    </Section>

    {/* SECTION 10 & 11 — POLICY ALIGNMENT + SDG STRIP */}
    <Section>
      <div className="text-center">
        <Eyebrow>Policy alignment</Eyebrow>
        <h2 className="text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.2] tracking-[-0.5px] text-ink">
          Built around India's environmental priorities
        </h2>
        <PolicyChips />

        <h2 className="mt-14 text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.2] tracking-[-0.5px] text-ink">
          Contributing to the Sustainable Development Goals
        </h2>
        <SdgStrip />
      </div>
    </Section>

    {/* SECTION 12 — WHAT'S NEW */}
    <Section tinted>
      <HeaderWithLink
        eyebrow="What's new"
        title="News and insights"
        to="/insights"
        linkLabel="All insights"
      />
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {newsItems.map((n) => (
          <Card key={n.title} to="/insights" className="flex flex-col">
            <div className="text-[11.5px] font-bold uppercase tracking-[1px] text-brand-600">
              {n.category}
            </div>
            <h3 className="mt-2 text-[19px] font-bold leading-[1.3] text-ink">{n.title}</h3>
            <p className="mt-2 text-[15px] text-muted">{n.summary}</p>
            <More>Read more</More>
          </Card>
        ))}
      </div>
    </Section>

    {/* SECTION 13 — TESTIMONIALS */}
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Eyebrow>Testimonials</Eyebrow>
          <Quote size={34} className="mb-3 text-brand-400" aria-hidden="true" />
          <p className="text-[20px] font-semibold leading-[1.6] text-brand-900">
            "SustainEco's field team delivered a rigorous baseline on time and in a format we could
            act on."
          </p>
          <p className="mt-3.5 text-muted">
            Name, Designation, Organisation{' '}
            <span className="rounded-md bg-[#FFF4D6] px-2 py-0.5 text-[11px] font-bold text-[#8A5B00]">
              Placeholder – real quote to be collected
            </span>
          </p>
        </div>
        <Img
          src={new URL('../assets/images/MSW Characterisation & Quantification Study.jpeg', import.meta.url).href}
          alt="SustainEco team conducting a waste characterisation study"
          className="h-full max-h-[300px] w-full rounded-[14px] object-cover"
        />
      </div>
    </Section>

    {/* SECTION 14 — FINAL CALL TO ACTION */}
    <CtaBand />
  </>
);

export default Home;
