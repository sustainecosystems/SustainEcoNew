import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FileDown, Megaphone, CalendarDays, ArrowRight } from 'lucide-react';
import { PageHead, Section, Card, More, IconBadge, Eyebrow } from '../components/ui';
import { insightTabs, blogPosts, publications, newsItems, newsletterBlurb } from '../data/insights';

const NOTE = (
  <span className="rounded-md bg-[#FFF4D6] px-2 py-0.5 text-[11px] font-bold text-[#8A5B00]">
    Sample content – articles still to be written
  </span>
);

const Insights = () => {
  // Tabs are real paths: /insights, /insights/publications, /insights/news, /insights/events.
  const { tab } = useParams();
  const active = tab ?? 'blog';
  const [subscribed, setSubscribed] = useState(false);

  const valid = insightTabs.some((t) => t.key === active && t.key !== 'policy');
  if (!valid) return <Navigate to="/insights" replace />;

  return (
    <>
      <PageHead
        eyebrow="Insights"
        title="Ideas, evidence and policy updates"
        lead="Articles, reports, policy updates, news and events from the SustainEco team."
        crumb="Insights"
      />

      <Section>
        <div className="mb-7 flex flex-wrap gap-2">
          {insightTabs.map((t) =>
            t.key === 'policy' ? (
              <Link
                key={t.key}
                to="/impact#policy"
                className="rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-[#2A3B34] transition-colors hover:border-brand-600"
              >
                {t.label}
              </Link>
            ) : (
              <Link
                key={t.key}
                to={t.key === 'blog' ? '/insights' : `/insights/${t.key}`}
                aria-current={active === t.key ? 'page' : undefined}
                className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active === t.key
                    ? 'border-brand-800 bg-brand-800 text-white'
                    : 'border-line bg-white text-[#2A3B34] hover:border-brand-600'
                }`}
              >
                {t.label}
              </Link>
            ),
          )}
        </div>

        {active === 'blog' && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((p) => (
                <Card key={p.title} className="flex flex-col">
                  <div className="text-[11.5px] font-bold uppercase tracking-[1px] text-brand-600">
                    {p.category}
                  </div>
                  <h3 className="mt-2 text-[19px] font-bold leading-[1.3] text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{p.summary}</p>
                  <More>Read more</More>
                </Card>
              ))}
            </div>
            <p className="mt-5">{NOTE}</p>
          </>
        )}

        {active === 'publications' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {publications.map((p) => (
              <Card key={p.title} className="flex flex-col">
                <IconBadge icon={FileDown} />
                <div className="text-[11.5px] font-bold uppercase tracking-[1px] text-brand-600">
                  {p.type}
                </div>
                <h3 className="mt-2 text-[19px] font-bold leading-[1.3] text-ink">{p.title}</h3>
                <More>Request a copy</More>
              </Card>
            ))}
          </div>
        )}

        {active === 'news' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((n) => (
              <Card key={n.title} className="flex flex-col">
                <IconBadge icon={Megaphone} />
                <div className="text-[11.5px] font-bold uppercase tracking-[1px] text-brand-600">
                  {n.category}
                </div>
                <h3 className="mt-2 text-[19px] font-bold leading-[1.3] text-ink">{n.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{n.summary}</p>
              </Card>
            ))}
          </div>
        )}

        {active === 'events' && (
          <Card className="max-w-[640px]">
            <IconBadge icon={CalendarDays} />
            <h3 className="text-[19px] font-bold text-ink">Events &amp; newsletter</h3>
            <p className="mt-2 text-[15px] text-muted">
              Webinars, workshops and trainings. We publish dates and registration links here as
              they are confirmed.
            </p>
            <p className="mt-4 text-[15px] text-muted">{newsletterBlurb}</p>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <label htmlFor="insights-email" className="sr-only">
                Email address
              </label>
              <input
                id="insights-email"
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-[10px] border border-[#C9D8D0] px-3.5 py-3 text-[15px]"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-[10px] bg-brand-600 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-800"
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </Card>
        )}
      </Section>

      <Section tinted>
        <Eyebrow>Also here</Eyebrow>
        <h2 className="mb-6 text-[clamp(24px,3vw,32px)] font-bold text-ink">
          Policy tracker, updated as notifications are issued
        </h2>
        <Link
          to="/impact#policy"
          className="inline-flex items-center gap-2 rounded-[10px] bg-brand-600 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-800"
        >
          Open the policy tracker <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Section>
    </>
  );
};

export default Insights;
