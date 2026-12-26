import React from 'react';
import { icon } from '../components/icons';
import { PageHead, Section, Card, IconBadge, More, CtaBand } from '../components/ui';
import { audiences } from '../data/audiences';

const WhoWeServe = () => (
  <>
    <PageHead
      eyebrow="Who we serve"
      title="Solutions for every partner in the waste and climate value chain"
      lead="We work with five groups of partners. Choose yours to see how we help."
      crumb="Who We Serve"
    />

    <Section>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((a) => {
          const Icon = icon(a.icon);
          return (
            <Card key={a.slug} to={`/who-we-serve/${a.slug}`} className="flex flex-col">
              <IconBadge icon={Icon} />
              <h3 className="mb-2 text-[19px] font-bold leading-[1.3] text-ink">{a.name}</h3>
              <p className="text-[15px] text-muted">{a.summary}</p>
              <More>See how we help</More>
            </Card>
          );
        })}
      </div>
    </Section>

    <CtaBand />
  </>
);

export default WhoWeServe;
