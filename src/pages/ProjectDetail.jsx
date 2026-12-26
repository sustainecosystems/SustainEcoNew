import React from 'react';
import Img from '../components/Img';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CircleCheck, MapPin, Building, Calendar, ArrowRight } from 'lucide-react';
import { Section, Wrap, Btn, SectionHeading, Card } from '../components/ui';
import { ProjectCard } from '../components/blocks';
import { getProject, projects } from '../data/projects';
import { getService } from '../data/services';

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <Navigate to="/projects" replace />;

  const related = projects.filter((p) => p.slug !== project.slug && p.tags.some((t) => project.tags.includes(t))).slice(0, 2);
  const cs = project.caseStudy;

  return (
    <>
      {/* Banner */}
      <div className="border-b border-line bg-brand-50 pt-10 pb-12">
        <Wrap>
          <div className="mb-3 text-[13px] text-muted">
            <Link to="/" className="font-semibold text-brand-600 hover:underline">Home</Link> /{' '}
            <Link to="/projects" className="font-semibold text-brand-600 hover:underline">Projects</Link> /{' '}
            {project.title}
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <div className="text-[11.5px] font-bold uppercase tracking-[1px] text-brand-600">
                {project.tags.join(' · ')}
              </div>
              <h1 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.15] tracking-[-0.8px] text-ink">
                {project.title}
              </h1>
              <p className="mt-3 text-[17px] text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#40564B]">
                {project.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-brand-600" aria-hidden="true" /> {project.location}
                  </span>
                )}
                {project.client && (
                  <span className="flex items-center gap-1.5">
                    <Building size={16} className="text-brand-600" aria-hidden="true" /> {project.client}
                  </span>
                )}
                {project.period && (
                  <span className="flex items-center gap-1.5">
                    <Calendar size={16} className="text-brand-600" aria-hidden="true" /> {project.period}
                  </span>
                )}
              </div>
            </div>
            <Img src={project.image} alt="" className="w-full rounded-[14px] object-cover" />
          </div>
        </Wrap>
      </div>

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            {cs?.challenge ? (
              <>
                <h2 className="text-[26px] font-bold text-ink">The challenge</h2>
                <p className="mt-3 text-[17px] text-muted">{cs.challenge}</p>

                <h2 className="mt-9 text-[26px] font-bold text-ink">Our approach</h2>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {cs.approach.map((a) => (
                    <li key={a} className="flex gap-2.5 text-[15.5px]">
                      <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-9 text-[26px] font-bold text-ink">Results</h2>
                <p className="mt-3 text-[17px] text-muted">
                  {cs.results ??
                    'This assignment is still running. We publish results once the study is complete and the client has approved the figures.'}
                </p>
              </>
            ) : (
              <>
                <h2 className="text-[26px] font-bold text-ink">About this assignment</h2>
                <p className="mt-3 text-[17px] text-muted">{project.description}</p>
                <p className="mt-4 text-[15px] text-muted">
                  A full case study for this project — the challenge, our approach and measured
                  results — is being prepared with the client.
                </p>
              </>
            )}
          </div>

          <aside className="rounded-[14px] border border-line bg-brand-50 p-6">
            <h3 className="text-[13px] font-semibold uppercase tracking-[1.5px] text-brand-600">
              Related services
            </h3>
            <div className="mt-3 flex flex-col gap-2">
              {project.services?.map((s) => {
                const svc = getService(s);
                return svc ? (
                  <Link
                    key={s}
                    to={`/services/${svc.slug}`}
                    className="text-[15px] font-semibold text-brand-800 hover:underline"
                  >
                    {svc.name}
                  </Link>
                ) : null;
              })}
            </div>
            <Btn to="/contact" className="mt-6 w-full justify-center">
              Discuss a similar project <ArrowRight size={18} aria-hidden="true" />
            </Btn>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tinted>
          <SectionHeading title="Related projects" />
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
};

export default ProjectDetail;
