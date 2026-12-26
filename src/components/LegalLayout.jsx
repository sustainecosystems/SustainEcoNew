import React from 'react';
import { PageHead, Wrap } from './ui';

export const LegalSection = ({ title, children }) => (
  <div className="rounded-[14px] border border-line bg-white p-6 sm:p-8">
    <h2 className="mb-3 text-[20px] font-bold text-ink sm:text-[22px]">{title}</h2>
    <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-muted sm:text-base">
      {children}
    </div>
  </div>
);

export const LegalPage = ({ title, lead, crumb, children }) => (
  <>
    <PageHead eyebrow="Legal" title={title} lead={lead} crumb={crumb ?? title} />
    <section className="bg-brand-50 py-14 sm:py-20">
      <Wrap className="max-w-[920px]">
        <div className="flex flex-col gap-6">{children}</div>
      </Wrap>
    </section>
  </>
);
