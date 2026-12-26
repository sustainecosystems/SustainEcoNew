import React from 'react';
import { LegalPage, LegalSection } from '../components/LegalLayout';

const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    lead="What we collect through this website, why we collect it, how we store it and the rights you have over it."
  >
      <LegalSection title="1. Information We Collect">
          <p>
            We may collect personal details you provide (name, email, phone), professional information (organization, role), and
            project-related data shared during engagements. We also collect limited usage and device data (browser type, pages
            visited, and timestamps) through analytics to improve site performance.
          </p>
        </LegalSection>

      <LegalSection title="2. How We Use Information">
          <ul className="list-disc list-inside space-y-2">
            <li>To respond to inquiries, proposals, and support requests.</li>
            <li>To deliver consulting engagements and project updates.</li>
            <li>To improve our website, services, and user experience.</li>
            <li>To meet legal, compliance, and security obligations.</li>
          </ul>
        </LegalSection>

      <LegalSection title="3. Cookies & Analytics">
          <p>
            We use cookies and analytics to understand site performance and user interactions. You can control cookies through your
            browser settings; disabling them may limit certain features.
          </p>
        </LegalSection>

      <LegalSection title="4. Data Sharing">
          <p>
            We do not sell personal data. We may share information with trusted service providers (hosting, analytics, communication
            tools) under confidentiality obligations, and when required by law or to protect rights and safety.
          </p>
        </LegalSection>

      <LegalSection title="5. Data Security">
          <p>
            We apply reasonable technical and organizational measures—including encryption in transit, access controls, and logging—to
            protect data against unauthorized access, alteration, or loss.
          </p>
        </LegalSection>

      <LegalSection title="6. Data Retention">
          <p>
            We retain personal data only as long as necessary for the purposes described above, to fulfill legal requirements, or to
            resolve disputes. When no longer needed, data is deleted or anonymized.
          </p>
        </LegalSection>

      <LegalSection title="7. Your Rights">
          <p>
            You may request access, correction, or deletion of your personal data, and you may withdraw consent where applicable. To
            exercise these rights, contact us using the details below.
          </p>
        </LegalSection>

      <LegalSection title="8. Contact">
          <p>
            For privacy questions or requests, email us at <a className="text-brand-600 underline" href="mailto:info@sustaineco.co.in">info@sustaineco.co.in</a>.
          </p>
        </LegalSection>
  </LegalPage>
);

export default PrivacyPolicy;
