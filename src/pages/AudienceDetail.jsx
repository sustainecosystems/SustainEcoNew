import React from 'react';
import Img from '../components/Img';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CircleCheck, ArrowRight } from 'lucide-react';
import { PageHead, Section, Wrap, Btn, SectionHeading } from '../components/ui';
import { ProjectCard } from '../components/blocks';
import { getAudience } from '../data/audiences';
import { projects } from '../data/projects';

const AudienceDetail = () => {
  const { slug } = useParams();
  const audience = getAudience(slug);

  if (!audience) return <Navigate to="/who-we-serve" replace />;

  const img = new URL(`../assets/images/${audience.image}`, import.meta.url).href;

  return (
    <>
      <PageHead
        eyebrow="Who we serve"
        title={audience.name}
        lead={audience.headline}
        crumb={
          <>
            <Link to="/who-we-serve" className="font-semibold text-brand-600 hover:underline">
              Who We Serve
            </Link>{' '}
            / {audience.name}
          </>
        }
      />

      <section className="bg-white py-14 sm:py-20">
        <Wrap>
          <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-[26px] font-bold text-ink">How we help</h2>
              <ul className="mt-4 flex flex-col gap-3.5">
                {audience.help.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[15.5px]">
                    <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Btn to="/contact" className="mt-7">
                Talk to us <ArrowRight size={18} aria-hidden="true" />
              </Btn>
            </div>
            <Img src={img} alt="" className="w-full rounded-[14px] object-cover" />
          </div>
        </Wrap>
      </section>

      <Section tinted>
        <SectionHeading title="Relevant projects" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
    </>
  );
};

export default AudienceDetail;
