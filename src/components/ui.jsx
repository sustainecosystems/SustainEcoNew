import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* Shared building blocks mirroring the draft prototype's design system:
   .wrap, section, .eyebrow, .btn, .card, .ph, .pagehead, .cta */

export const Wrap = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>
);

export const Section = ({ tinted = false, className = '', id, children }) => (
  <section
    id={id}
    className={`py-14 sm:py-20 ${tinted ? 'bg-brand-50' : 'bg-white'} ${className}`}
  >
    <Wrap>{children}</Wrap>
  </section>
);

export const Eyebrow = ({ children, className = '' }) => (
  <div
    className={`text-[12.5px] font-bold uppercase tracking-[2px] text-brand-600 mb-2.5 ${className}`}
  >
    {children}
  </div>
);

export const Lead = ({ children, className = '' }) => (
  <p className={`text-[18px] text-muted max-w-[720px] ${className}`}>{children}</p>
);

export const SectionHeading = ({ eyebrow, title, lead, center = false, className = '' }) => (
  <div className={`${center ? 'text-center' : ''} ${className}`}>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="text-[clamp(26px,3.3vw,38px)] leading-[1.2] font-bold tracking-[-0.5px] mb-3.5 text-ink">
      {title}
    </h2>
    {lead && <Lead className={center ? 'mx-auto' : ''}>{lead}</Lead>}
  </div>
);

const BTN_BASE =
  'inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[15px] font-semibold transition-colors duration-200 cursor-pointer';

const VARIANTS = {
  solid: 'bg-brand-600 text-white hover:bg-brand-800',
  ghost: 'bg-transparent text-brand-800 border-[1.5px] border-brand-600 hover:bg-brand-100',
  light: 'bg-white text-brand-800 hover:bg-brand-100',
  lime: 'bg-brand-400 text-brand-900 hover:bg-brand-300',
  onDark:
    'bg-transparent text-white border-[1.5px] border-white hover:bg-white/10',
};

export const Btn = ({ to, href, variant = 'solid', className = '', children, ...rest }) => {
  const cls = `${BTN_BASE} ${VARIANTS[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
};

export const Card = ({ as: As = 'div', to, className = '', children, ...rest }) => {
  const cls = `rounded-[14px] border border-line bg-white p-6 transition duration-200 hover:border-brand-600 hover:shadow-[0_12px_30px_rgba(15,90,71,0.08)] hover:-translate-y-0.5 ${className}`;
  if (to) return <Link to={to} className={`block ${cls}`} {...rest}>{children}</Link>;
  return <As className={cls} {...rest}>{children}</As>;
};

export const IconBadge = ({ icon: Icon, className = '' }) => (
  <div
    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 mb-4 ${className}`}
  >
    <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
  </div>
);

export const More = ({ children = 'Learn more' }) => (
  <span className="mt-3.5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-600">
    {children} <ArrowRight size={16} aria-hidden="true" />
  </span>
);

/* Dashed photo placeholder from the draft, used only where no approved
   photograph exists yet. */
export const PhotoPlaceholder = ({ label, dark = false, minHeight = 200, className = '' }) => (
  <div
    style={{ minHeight }}
    className={`flex flex-col items-center justify-center gap-1.5 rounded-[14px] p-5 text-center text-[13px] ${
      dark ? 'ph-block-dark' : 'ph-block'
    } ${className}`}
  >
    <span>{label}</span>
  </div>
);

/* Page banner used by every inner page. */
export const PageHead = ({ eyebrow, title, lead, crumb }) => (
  <div className="bg-brand-50 border-b border-line pt-14 pb-12">
    <Wrap>
      {crumb && (
        <div className="mb-3 text-[13px] text-muted">
          <Link to="/" className="font-semibold text-brand-600 hover:underline">
            Home
          </Link>{' '}
          / {crumb}
        </div>
      )}
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="text-[clamp(30px,4vw,46px)] leading-[1.1] font-bold tracking-[-1px] text-ink">
        {title}
      </h1>
      {lead && <Lead className="mt-3">{lead}</Lead>}
    </Wrap>
  </div>
);

/* Closing call to action — Home SECTION 14, reused across inner pages. */
export const CtaBand = ({
  title = "Let's build a cleaner, circular future together.",
  text = 'Tell us what you need – a study, a compliance plan, a recycling partner or a digital system – and we will get back within two working days.',
}) => (
  <section className="py-14 sm:py-20 bg-white">
    <Wrap>
      <div className="bg-brand-cta flex flex-col items-start justify-between gap-7 rounded-[22px] p-8 text-white sm:p-14 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-[clamp(24px,3vw,34px)] font-bold leading-[1.2] tracking-[-0.5px]">
            {title}
          </h2>
          <p className="mt-3 max-w-[640px] text-[#DDF0E6]">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Btn to="/contact" variant="light">
            Partner With Us <ArrowRight size={18} aria-hidden="true" />
          </Btn>
        </div>
      </div>
    </Wrap>
  </section>
);

export const Pill = ({ pillar, pillars }) => (
  <span
    className={`mb-3 inline-block w-max rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[1px] ${pillars[pillar].chip}`}
  >
    {pillars[pillar].name}
  </span>
);
