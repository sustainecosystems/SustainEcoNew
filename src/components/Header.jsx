import React, { useEffect, useState } from 'react';
import Img from './Img';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { mainNav, company } from '../data/site';

const logo = new URL('../assets/images/logo.png', import.meta.url).href;

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  const linkClass = ({ isActive }) =>
    `rounded-lg px-[11px] py-2 text-[14.5px] font-semibold transition-colors ${
      isActive ? 'bg-brand-100 text-brand-800' : 'text-[#2A3B34] hover:bg-brand-100 hover:text-brand-800'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/97 backdrop-blur-sm">
      <div className="mx-auto flex h-[74px] w-full max-w-[1200px] items-center justify-between gap-4 px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${company.shortName} home`}>
          <Img src={logo} alt="" fallbackLabel="SustainEco logo" className="h-11 w-auto" />
          <span className="hidden sm:block">
            <span className="block text-[21px] font-bold leading-none text-brand-800">
              Sustain<span className="text-brand-600">Eco</span>
            </span>
            <span className="mt-1 block text-[9.5px] tracking-[2.2px] text-muted">
              SYSTEMS &amp; SERVICES
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {mainNav.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-[10px] bg-brand-600 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-800 xl:inline-flex"
        >
          Partner With Us <ArrowRight size={18} aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="text-brand-800 xl:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white px-6 pb-4 pt-3 xl:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {mainNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-[10px] bg-brand-600 px-5 py-3 text-[15px] font-semibold text-white"
            >
              Partner With Us <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
