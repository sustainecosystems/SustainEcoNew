import React, { useState } from 'react';
import Img from './Img';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram } from 'lucide-react';
import { company, footerNav, legalNav } from '../data/site';
import { newsletterBlurb } from '../data/insights';

const logo = new URL('../assets/images/logo.png', import.meta.url).href;

/* Lucide ships the old Twitter bird, and its `X` export is a close/cross mark.
   This is the current X wordmark, drawn as a filled path. */
const XLogo = ({ size = 18, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...rest}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

const Footer = () => {
  const [joined, setJoined] = useState(false);

  return (
    <footer className="bg-brand-900 pb-7 pt-16 text-[#C7DED2]">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Img src={logo} alt="" fallbackLabel="SustainEco logo" className="h-11 w-auto" />
              <span>
                <span className="block text-[21px] font-bold leading-none text-white">
                  Sustain<span className="text-brand-400">Eco</span>
                </span>
                <span className="mt-1 block text-[9.5px] tracking-[2.2px] text-[#9FC3B2]">
                  SYSTEMS &amp; SERVICES
                </span>
              </span>
            </div>
            <p className="mt-3.5 text-sm">{company.tagline}</p>
            <div className="mt-3.5 flex gap-2.5">
              {[
                [Linkedin, 'LinkedIn'],
                [Instagram, 'Instagram'],
                [XLogo, 'X'],
              ].map(([Icon, label]) => (
                <a
                  key={label}
                  href="/contact"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2E6A5A] transition-colors hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerNav).map(([heading, links]) => (
            <div key={heading}>
              <h2 className="mb-3.5 text-sm font-semibold text-white">{heading}</h2>
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="mb-2 block text-sm transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          ))}

          <div>
            <h2 className="mb-3.5 text-sm font-semibold text-white">Contact</h2>
            <p className="text-sm">{company.address}</p>
            <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="mt-2 block text-sm hover:text-white">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="block text-sm hover:text-white">
              {company.email}
            </a>

            <p className="mt-4 text-sm">{newsletterBlurb}</p>
            <form
              className="mt-2.5 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-[10px] border border-[#2E6A5A] bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted"
              />
              <button
                type="submit"
                className="shrink-0 rounded-[10px] bg-brand-600 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400 hover:text-brand-900"
              >
                {joined ? 'Subscribed' : 'Join'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-2.5 border-t border-[#23574A] pt-5 text-[13px]">
          <span>
            © {new Date().getFullYear()} {company.incorporated ? company.legalName : company.displayName}
          </span>
          <span>
            {legalNav.map((l) => (
              <Link key={l.to} to={l.to} className="ml-3.5 hover:text-white">
                {l.label}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
