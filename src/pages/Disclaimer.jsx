import React from 'react';
import { Link } from 'react-router-dom';
import { LegalPage, LegalSection } from '../components/LegalLayout';
import { company } from '../data/site';

/* Section 12.1 of the content document defines this page as:
   "Information on the website, including policy summaries, is general and not
   legal advice." The sections below state exactly that and nothing further. */
const Disclaimer = () => (
  <LegalPage
    title="Disclaimer"
    lead="Information on this website, including our policy summaries, is general and is not legal advice."
  >
    <LegalSection title="1. General information only">
      <p>
        The content on this website is published for general information. It is not legal,
        financial, engineering or compliance advice, and it does not create an advisory
        relationship between you and {company.shortName}.
      </p>
    </LegalSection>

    <LegalSection title="2. Policy summaries">
      <p>
        Our{' '}
        <Link to="/impact#policy" className="font-semibold text-brand-600 underline">
          policy tracker
        </Link>{' '}
        and the regulatory references across this site are short summaries, based on information
        available up to mid-2026. Rules and dates change often.
      </p>
      <p>
        Before relying on any rule named here, check it against the latest notification published
        by the MoEFCC, CPCB, MoHUA or SEBI, as applicable. Where a summary and an official
        notification differ, the notification governs.
      </p>
    </LegalSection>

    <LegalSection title="3. Contact">
      <p>
        If you believe something on this site is inaccurate or out of date, please tell us at{' '}
        <a className="font-semibold text-brand-600 underline" href={`mailto:${company.email}`}>
          {company.email}
        </a>
        .
      </p>
    </LegalSection>
  </LegalPage>
);

export default Disclaimer;
