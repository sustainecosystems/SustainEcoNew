import React from 'react';
import Img from '../components/Img';
import { CircleCheck, Mail } from 'lucide-react';
import { PageHead, Section, SectionHeading, Card, Btn, Lead } from '../components/ui';
import {
  careersIntro,
  whyJoin,
  hasOpenings,
  noOpeningsMessage,
  typicalRoles,
  equalOpportunity,
} from '../data/careers';
import { company } from '../data/site';

const img = new URL('../assets/images/Social Development & Socio-Economic Studies.jpeg', import.meta.url).href;

const Careers = () => (
  <>
    <PageHead
      eyebrow="Careers"
      title="Build a cleaner, circular future with us"
      lead={careersIntro}
      crumb="Careers"
    />

    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading eyebrow="Why join us" title="Why join us" />
          <ul className="mt-5 flex flex-col gap-3.5">
            {whyJoin.map((w) => (
              <li key={w} className="flex gap-2.5 text-[15.5px]">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
        <Img src={img} alt="SustainEco team members at work" className="w-full rounded-[14px] object-cover" />
      </div>
    </Section>

    <Section tinted>
      <SectionHeading
        eyebrow="Current openings"
        title={hasOpenings ? 'Open roles' : 'No open roles right now'}
      />

      {!hasOpenings && (
        <Card className="mt-5 max-w-[760px] bg-white">
          <p className="text-[16px] text-muted">{noOpeningsMessage}</p>
          <Btn href={`mailto:${company.careersEmail}`} className="mt-5">
            <Mail size={18} aria-hidden="true" /> Send us your CV
          </Btn>
        </Card>
      )}

      <h3 className="mt-12 mb-2 text-[22px] font-bold text-ink">
        The roles we usually recruit for
      </h3>
      <Lead className="mb-6">
        These are not live vacancies. They show the kinds of positions we hire into, so you know
        where your experience might fit.
      </Lead>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[14.5px]">
          <thead>
            <tr>
              <th className="bg-brand-800 p-3.5 text-left font-semibold text-white">Role</th>
              <th className="bg-brand-800 p-3.5 text-left font-semibold text-white">Location</th>
              <th className="bg-brand-800 p-3.5 text-left font-semibold text-white">Type</th>
            </tr>
          </thead>
          <tbody>
            {typicalRoles.map((r, i) => (
              <tr key={r.role} className={i % 2 ? 'bg-white' : ''}>
                <td className="border-b border-line p-3.5 align-top font-semibold text-ink">{r.role}</td>
                <td className="border-b border-line p-3.5 align-top text-muted">{r.location}</td>
                <td className="border-b border-line p-3.5 align-top text-muted">{r.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>

    <Section id="apply">
      <SectionHeading
        eyebrow="Apply"
        title="Send us your CV"
        lead="Don't see a suitable role? Send your CV to our careers inbox and we will get in touch when a matching role opens."
      />
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Btn href={`mailto:${company.careersEmail}`}>
          <Mail size={18} aria-hidden="true" /> {company.careersEmail}
        </Btn>
      </div>
      <p className="mt-8 max-w-[760px] text-[15px] text-muted">{equalOpportunity}</p>
    </Section>
  </>
);

export default Careers;
