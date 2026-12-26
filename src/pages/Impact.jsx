import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { Info, MapPin } from 'lucide-react';
import { PageHead, Section, SectionHeading, Eyebrow, Lead, CtaBand, Card } from '../components/ui';
import { StatsBand, SdgStrip } from '../components/blocks';
import { footprint, policies, policyNote } from '../data/impact';
import { getService } from '../data/services';
// The India SVG map is large and only used here, so it loads on demand.
const IndiaMap = lazy(() => import('../components/IndiaMap'));

const Impact = () => (
  <>
    <PageHead
      eyebrow="Impact"
      title="Measured, modest and verifiable"
      lead="We report what we can prove. These numbers are updated every quarter."
      crumb="Impact"
    />

    <StatsBand />

    {/* 9.3 Project footprint */}
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Eyebrow>Project footprint</Eyebrow>
          <h2 className="mb-3.5 text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.2] tracking-[-0.5px] text-ink">
            Where we work
          </h2>
          <Lead>
            Uttar Pradesh · Uttarakhand · Maharashtra · Delhi · West Bengal · plus survey work in
            the United Arab Emirates and South Africa.
          </Lead>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 text-[13px] font-semibold uppercase tracking-[1.5px] text-brand-600">
                States / UTs
              </h3>
              <ul className="flex flex-col gap-1.5">
                {footprint.states.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-[15px] text-muted">
                    <MapPin size={15} className="text-brand-600" aria-hidden="true" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-[13px] font-semibold uppercase tracking-[1.5px] text-brand-600">
                International
              </h3>
              <ul className="flex flex-col gap-1.5">
                {footprint.countries.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-[15px] text-muted">
                    <MapPin size={15} className="text-brand-600" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="rounded-[14px] border border-line bg-white p-4">
          <Suspense
            fallback={
              <div className="flex h-[320px] items-center justify-center text-sm text-muted">
                Loading map…
              </div>
            }
          >
            <IndiaMap />
          </Suspense>
          <p className="mt-2 text-center text-[13px] text-muted">
            States where SustainEco has delivered assignments
          </p>
        </div>
      </div>
    </Section>

    {/* 9.2 SDG alignment */}
    <Section tinted>
      <SectionHeading
        center
        eyebrow="SDG alignment"
        title="Contributing to the Sustainable Development Goals"
      />
      <SdgStrip showHow />
    </Section>

    {/* 9.4 Policy tracker */}
    <Section id="policy">
      <Eyebrow>Policy tracker</Eyebrow>
      <h2 className="mb-3.5 text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.2] tracking-[-0.5px] text-ink">
        Built around India's environmental rules and missions
      </h2>
      <Lead>
        Summaries of the rules that shape our clients' obligations, and how we help.
      </Lead>

      <Card className="mt-5 flex gap-3 border-[#F0DCA8] bg-[#FFF8E7] hover:border-[#F0DCA8] hover:translate-y-0 hover:shadow-none">
        <Info size={20} className="mt-0.5 shrink-0 text-[#8A5B00]" aria-hidden="true" />
        <p className="text-[14.5px] text-[#6B4A00]">{policyNote}</p>
      </Card>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-[14.5px]">
          <thead>
            <tr>
              <th className="bg-brand-800 p-3.5 text-left font-semibold text-white">Rule / mission</th>
              <th className="bg-brand-800 p-3.5 text-left font-semibold text-white">What it means</th>
              <th className="bg-brand-800 p-3.5 text-left font-semibold text-white">How SustainEco helps</th>
            </tr>
          </thead>
          <tbody>
            {policies.map((p, i) => (
              <tr key={p.rule} className={i % 2 ? 'bg-brand-50' : ''}>
                <td className="border-b border-line p-3.5 align-top font-semibold text-ink">
                  {p.rule}
                </td>
                <td className="border-b border-line p-3.5 align-top text-muted">{p.means}</td>
                <td className="border-b border-line p-3.5 align-top">
                  <div className="flex flex-col gap-1">
                    {p.helps.map((h) => {
                      const svc = getService(h);
                      return svc ? (
                        <Link
                          key={h}
                          to={`/services/${svc.slug}`}
                          className="font-semibold text-brand-600 hover:underline"
                        >
                          {svc.name}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>

    <CtaBand />
  </>
);

export default Impact;
