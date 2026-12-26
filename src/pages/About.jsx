import React from 'react';
import Img from '../components/Img';
import { CircleCheck, Target, Compass, Award, ShieldCheck, UserRound } from 'lucide-react';
import { PageHead, Section, SectionHeading, Card, Eyebrow, CtaBand, Lead } from '../components/ui';
import { StatsBand } from '../components/blocks';
import {
  whoWeAre,
  vision,
  mission,
  values,
  approach,
  extraDifferentiators,
  director,
  advisors,
  registrations,
  policiesList,
} from '../data/about';
import { whyUs } from '../data/site';

const teamImg = new URL('../assets/images/Collaborating For a Greener India.jpeg', import.meta.url).href;

const About = () => (
  <>
    <PageHead
      eyebrow="About us"
      title="Evidence, systems and partnership for a cleaner India"
      lead="SustainEco Systems and Services is an Indian environmental solutions company working across the full chain of environmental services."
      crumb="About Us"
    />

    {/* 5.1 Who We Are */}
    <Section>
      <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading eyebrow="About us" title="Who we are" />
          {whoWeAre.map((p) => (
            <p key={p.slice(0, 40)} className="mt-4 text-[17px] text-muted">
              {p}
            </p>
          ))}
        </div>
        <Img
          src={teamImg}
          alt="The SustainEco team working in the field"
          className="w-full rounded-[14px] object-cover"
        />
      </div>
    </Section>

    {/* 5.2 Vision, Mission and Values */}
    <Section tinted>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="bg-white">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
            <Compass size={24} aria-hidden="true" />
          </div>
          <h3 className="mb-2 text-[19px] font-bold text-ink">Our vision</h3>
          <p className="text-[15px] text-muted">{vision}</p>
        </Card>
        <Card className="bg-white">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
            <Target size={24} aria-hidden="true" />
          </div>
          <h3 className="mb-3 text-[19px] font-bold text-ink">Our mission</h3>
          <ul className="flex flex-col gap-3">
            {mission.map((m) => (
              <li key={m} className="flex gap-2.5 text-[15px] text-muted">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <h3 className="mt-14 mb-5 text-[22px] font-bold text-ink">Our values</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {values.map(([name, text]) => (
          <Card key={name} className="bg-white">
            <h4 className="mb-2 text-[19px] font-bold text-ink">{name}</h4>
            <p className="text-[15px] text-muted">{text}</p>
          </Card>
        ))}
      </div>
    </Section>

    {/* 5.4 Our Approach */}
    <Section>
      <SectionHeading center eyebrow="What guides us" title="Our approach" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {approach.map(([name, text]) => (
          <Card key={name}>
            <h3 className="mb-2 text-[19px] font-bold text-ink">{name}</h3>
            <p className="text-[15px] text-muted">{text}</p>
          </Card>
        ))}
      </div>
    </Section>

    <StatsBand />

    {/* 5.3 Leadership and Advisors */}
    <Section id="leadership">
      <SectionHeading center eyebrow="Leadership & advisors" title="The people behind SustainEco" />

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[320px_1fr]">
        <Img
          src={director.image}
          alt={director.name}
          className="aspect-[4/5] w-full rounded-[14px] object-cover"
        />
        <div>
          <h3 className="text-[24px] font-bold text-ink">{director.name}</h3>
          <div className="text-[15px] font-semibold text-brand-600">{director.role}</div>
          {director.bio.map((p) => (
            <p key={p.slice(0, 40)} className="mt-4 text-[16px] text-muted">
              {p}
            </p>
          ))}
        </div>
      </div>

      <h3 className="mt-14 mb-2 text-[22px] font-bold text-ink">Advisory board</h3>
      <p className="mb-5 max-w-[720px] text-[15px] text-muted">
        Advisor profiles are placeholders in the approved content document. Names, organisations
        and figures are to be confirmed before go-live.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {advisors.map((a) => (
          <Card key={a.role}>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <UserRound size={24} aria-hidden="true" />
            </div>
            <h4 className="text-[19px] font-bold leading-tight text-ink">{a.name}</h4>
            <div className="text-sm font-semibold text-brand-600">{a.role}</div>
            <p className="mt-2 text-sm font-medium text-ink">{a.expertise}</p>
            <p className="mt-1.5 text-sm text-muted">{a.bio}</p>
            <span className="mt-3 inline-block rounded-md bg-[#FFF4D6] px-2 py-0.5 text-[11px] font-bold text-[#8A5B00]">
              Placeholder
            </span>
          </Card>
        ))}
      </div>
    </Section>

    {/* 5.5 Why SustainEco */}
    <Section tinted>
      <SectionHeading center eyebrow="Why SustainEco" title="What sets us apart" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...whyUs, ...extraDifferentiators].map(([title, text]) => (
          <Card key={title} className="bg-white">
            <h3 className="mb-2 text-[19px] font-bold text-ink">{title}</h3>
            <p className="text-[15px] text-muted">{text}</p>
          </Card>
        ))}
      </div>
    </Section>

    {/* 5.6 Registrations and Policies */}
    <Section>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
            <Award size={24} aria-hidden="true" />
          </div>
          <Eyebrow>Registrations</Eyebrow>
          <ul className="mt-2 flex flex-col gap-3">
            {registrations.map((r) => (
              <li key={r} className="flex gap-2.5 text-[15px] text-muted">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted">
            Registration numbers are published as each one is issued.
          </p>
        </Card>
        <Card>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
            <ShieldCheck size={24} aria-hidden="true" />
          </div>
          <Eyebrow>Policies</Eyebrow>
          <ul className="mt-2 flex flex-col gap-3">
            {policiesList.map((p) => (
              <li key={p} className="flex gap-2.5 text-[15px] text-muted">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>

    <CtaBand />
  </>
);

export default About;
