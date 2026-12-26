import React from 'react';
import { LegalPage, LegalSection } from '../components/LegalLayout';

const TermsOfService = () => (
  <LegalPage
    title="Terms of Use"
    lead="The terms on which you may use this website and the content published on it."
  >
      <LegalSection title="1. Acceptance of Terms">
          <p>
            By accessing this site or engaging our services, you agree to these Terms of Service. If you do not agree, please
            discontinue use of the site and services.
          </p>
        </LegalSection>

      <LegalSection title="2. Services">
          <p>
            We provide environmental, sustainability, and advisory services as described on this site or in written proposals. Scope,
            deliverables, timelines, and fees will be defined in project-specific agreements.
          </p>
        </LegalSection>

      <LegalSection title="3. Use of the Site">
          <ul className="list-disc list-inside space-y-2">
            <li>Do not misuse the site (e.g., introduce malware, attempt unauthorized access, scrape without consent).</li>
            <li>Content is provided for informational purposes; we may update or remove it without notice.</li>
            <li>Third-party links are provided for convenience; we are not responsible for their content or policies.</li>
          </ul>
        </LegalSection>

      <LegalSection title="4. Intellectual Property">
          <p>
            Unless otherwise stated, site content, branding, and materials are owned by SustaiNECO or licensors. You may not copy,
            modify, or redistribute without prior written consent, except for fair use with attribution.
          </p>
        </LegalSection>

      <LegalSection title="5. Confidentiality">
          <p>
            During engagements, each party may receive confidential information. Both parties agree to protect such information and
            use it only for the intended project purposes, subject to any applicable NDAs.
          </p>
        </LegalSection>

      <LegalSection title="6. Disclaimers">
          <p>
            Services and site content are provided "as is" without warranties of any kind. We do not guarantee uninterrupted access
            or error-free content. Regulatory outcomes and third-party actions are beyond our control.
          </p>
        </LegalSection>

      <LegalSection title="7. Liability">
          <p>
            To the maximum extent permitted by law, SustaiNECO is not liable for indirect, incidental, or consequential damages arising
            from use of the site or services. Our aggregate liability in connection with a project is limited to fees paid for that
            project.
          </p>
        </LegalSection>

      <LegalSection title="8. Payments">
          <p>
            Fees, invoicing, and payment terms are defined in project agreements. Late payments may incur finance charges as specified
            in the applicable agreement.
          </p>
        </LegalSection>

      <LegalSection title="9. Termination">
          <p>
            Either party may terminate a project or access to the site for material breach, misuse, or as otherwise provided in the
            applicable agreement. Rights and obligations that by nature should survive (e.g., confidentiality, IP, payment) will
            continue after termination.
          </p>
        </LegalSection>

      <LegalSection title="10. Governing Law">
          <p>
            These Terms are governed by the laws of India. Disputes will be subject to the exclusive jurisdiction of courts located in
            India, unless otherwise agreed in writing.
          </p>
        </LegalSection>

      <LegalSection title="11. Contact">
          <p>
            For questions about these Terms, email <a className="text-brand-600 underline" href="mailto:info@sustaineco.co.in">info@sustaineco.co.in</a>.
          </p>
        </LegalSection>
  </LegalPage>
);

export default TermsOfService;
