import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Send, CircleCheck } from 'lucide-react';
import { PageHead, Section, Card, Eyebrow } from '../components/ui';
import { company } from '../data/site';

const AUDIENCE_OPTIONS = [
  'Government / ULB',
  'Corporate / Brand owner',
  'Bulk waste generator',
  'Industry / Recycler',
  'NGO / Development partner',
  'Other',
];

const SERVICE_OPTIONS = [
  'Waste management',
  'Legacy waste',
  'Recycling & EPR',
  'Climate & ESG',
  'Digital systems',
  'Infrastructure & O&M',
  'Social development & research',
  'Other',
];

const field =
  'w-full rounded-[10px] border border-[#C9D8D0] bg-white px-3.5 py-3 text-[15px] text-ink';
const labelCls = 'mb-1.5 block text-[13.5px] font-semibold text-[#2A3B34]';

const Contact = () => {
  // Set when arriving from a service page's "Discuss your requirement" button,
  // so the URL stays clean.
  const preselect = useLocation().state?.service ?? null;
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // No backend is wired up yet: the form validates and confirms locally.
    // Point this at your form handler or CRM endpoint before go-live.
    setSent(true);
  };

  return (
    <>
      <PageHead
        eyebrow="Contact"
        title="Let's collaborate on building a sustainable future together"
        lead="Tell us what you need. Our team will respond within two working days."
        crumb="Contact"
      />

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* Enquiry form */}
          <div>
            {sent ? (
              <Card className="flex gap-3 border-brand-600 bg-brand-100">
                <CircleCheck size={24} className="mt-0.5 shrink-0 text-brand-800" aria-hidden="true" />
                <div>
                  <h2 className="text-[19px] font-bold text-brand-800">Thank you — your enquiry is noted.</h2>
                  <p className="mt-1.5 text-[15px] text-brand-800">
                    We will get back to you within two working days.
                  </p>
                </div>
              </Card>
            ) : (
              <form onSubmit={onSubmit} noValidate={false}>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls} htmlFor="name">Full name *</label>
                    <input id="name" name="name" required className={field} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="org">Organisation *</label>
                    <input id="org" name="organisation" required className={field} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="designation">Designation</label>
                    <input id="designation" name="designation" className={field} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="email">Email *</label>
                    <input id="email" name="email" type="email" required className={field} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="phone">Phone *</label>
                    <input id="phone" name="phone" type="tel" required className={field} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="city">City</label>
                    <input id="city" name="city" className={field} />
                  </div>
                </div>

                <div className="mt-3.5">
                  <label className={labelCls} htmlFor="audience">I am a…</label>
                  <select id="audience" name="audience" className={field} defaultValue="">
                    <option value="" disabled>Please choose</option>
                    {AUDIENCE_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <fieldset className="mt-5">
                  <legend className={labelCls}>Services I'm interested in</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {SERVICE_OPTIONS.map((o) => (
                      <label key={o} className="flex items-center gap-2 text-[14.5px] font-medium">
                        <input
                          type="checkbox"
                          name="services"
                          value={o}
                          defaultChecked={Boolean(preselect)}
                          className="h-4 w-4 accent-[#1B8A5A]"
                        />
                        {o}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-3.5">
                  <label className={labelCls} htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className={field}
                    defaultValue={
                      preselect ? `I would like to discuss: ${preselect}.` : ''
                    }
                  />
                </div>

                <label className="mt-4 flex items-start gap-2.5 text-[14.5px] text-muted">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#1B8A5A]"
                  />
                  <span>
                    I agree to SustainEco storing my details to respond to this enquiry.
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-brand-600 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Send Message <Send size={18} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Office details */}
          <aside className="rounded-[14px] border border-line bg-brand-50 p-6">
            <Eyebrow>Our office</Eyebrow>
            <ul className="mt-3 flex flex-col gap-4">
              <li className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span className="text-[15px] text-muted">{company.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <a
                  href={`tel:${company.phone.replace(/\s/g, '')}`}
                  className="text-[15px] font-semibold text-brand-800 hover:underline"
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-[15px] font-semibold text-brand-800 hover:underline"
                >
                  {company.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
              <iframe
                title="SustainEco office location"
                src="https://www.google.com/maps?q=Ajnara+Le+Garden,+Sector+16B,+Greater+Noida+West,+Uttar+Pradesh+201306&output=embed"
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
              />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
};

export default Contact;
