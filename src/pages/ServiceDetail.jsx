import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { icon } from '../components/icons';
import { CircleCheck, ArrowRight } from 'lucide-react';
import { PageHead, Section, Wrap, Btn, Eyebrow } from '../components/ui';
import { ProjectCard, ServiceTile } from '../components/blocks';
import { getService, servicesByPillar } from '../data/services';
import { projectsForService } from '../data/projects';
import { pillars } from '../data/site';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = icon(service.icon);
  const pillar = pillars[service.pillar];
  const related = projectsForService(service.slug, 2);
  const siblings = servicesByPillar(service.pillar).filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHead
        eyebrow={`${pillar.name} services`}
        title={service.name}
        lead={service.headline}
        crumb={
          <>
            <Link to="/services" className="font-semibold text-brand-600 hover:underline">
              Services
            </Link>{' '}
            / {service.name}
          </>
        }
      />

      <section className="bg-white py-14 sm:py-20">
        <Wrap>
          <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-[17px] text-muted">{service.intro}</p>

              <h2 className="mt-9 text-[26px] font-bold text-ink">What we offer</h2>
              <ul className="mt-4 flex flex-col gap-4">
                {service.offers.map((offer) => {
                  // The document itself separates lead-in from detail with an en-dash.
                  const [lead, ...rest] = offer.split(' – ');
                  const detail = rest.join(' – ');
                  return (
                    <li key={offer} className="flex gap-2.5">
                      <CircleCheck size={20} className="mt-1 shrink-0 text-brand-600" aria-hidden="true" />
                      <span className="text-[15.5px]">
                        <strong className="font-semibold text-ink">{lead}</strong>
                        {detail && <span className="text-muted"> – {detail}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {related.length > 0 && (
                <>
                  <h2 className="mt-10 text-[26px] font-bold text-ink">Related projects</h2>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {related.map((p) => (
                      <ProjectCard key={p.slug} project={p} />
                    ))}
                  </div>
                </>
              )}
            </div>

            <aside className="rounded-[14px] border border-line bg-brand-50 p-6 lg:sticky lg:top-[100px]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[1.5px] text-brand-600">
                Who it's for
              </h3>
              <p className="mt-1.5 text-[15px] text-muted">{service.whoFor}</p>
              <h3 className="mt-4 text-[13px] font-semibold uppercase tracking-[1.5px] text-brand-600">
                Outcomes
              </h3>
              <p className="mt-1.5 text-[15px] text-muted">{service.outcomes}</p>
              <Btn to="/contact" state={{ service: service.name }} className="mt-6 w-full justify-center">
                Discuss your requirement <ArrowRight size={18} aria-hidden="true" />
              </Btn>
            </aside>
          </div>
        </Wrap>
      </section>

      {siblings.length > 0 && (
        <Section tinted>
          <Eyebrow>More in this pillar</Eyebrow>
          <h2 className="mb-5 text-[clamp(24px,3vw,32px)] font-bold text-ink">
            Other {pillar.name.toLowerCase()} services
          </h2>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {siblings.map((s) => (
              <ServiceTile key={s.slug} service={s} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
};

export default ServiceDetail;
