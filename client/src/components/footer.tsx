// Footer.tsx
import React from "react";
import { Link } from "react-router-dom";
import { SITE } from '../config/site'

type FooterProps = {
  company?: string;
  email?: string;
  phone?: string;
  phoneDisplay?: string;
  phoneLocal?: string;
  addressLines?: string[];
  links?: { label: string; href: string }[];
  socials?: { label: string; href: string; icon: React.ReactNode }[];
};

const IconMail = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4z" />
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 8l8 5 8-5" />
  </svg>
);

const IconPhone = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      d="M2 5l4-2 4 8-3 2a12 12 0 006 6l2-3 8 4-2 4c-8 1-15-6-17-14z" />
  </svg>
);

const IconMap = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      d="M9 20l-5 2V6l5-2 6 2 5-2v16l-5 2-6-2zM15 6v14" />
  </svg>
);

const IconIG = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm6.5-.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
  </svg>
);

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0H12v2.2h.06c.63-1.2 2.17-2.46 4.47-2.46C20.91 7.74 22 10.2 22 14.06V24h-5v-8.7c0-2.08-.04-4.76-2.9-4.76-2.9 0-3.35 2.26-3.35 4.6V24H7.5V8z" />
  </svg>
);

const POLICY_LINKS = [
  { label: "Refund & Shipping Policy", href: "/refund-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export default function Footer({
  company = SITE.company,
  email = SITE.email,
  phone = SITE.phone,
  phoneDisplay = SITE.phoneDisplay,
  phoneLocal = SITE.phoneLocal,
  addressLines = SITE.addressLines,
  links = [
    { label: "Services", href: "/#services" },
    { label: "Capabilities", href: "/#capabilities" },
    { label: "Materials", href: "/#materials" },
  ],
  socials = [
    { label: "Instagram", href: SITE.socials[0].href, icon: <IconIG /> },
    { label: "LinkedIn", href: SITE.socials[1].href, icon: <IconLinkedIn /> },
  ],
}: FooterProps) {
  return (
    <footer id="footer" className="mt-16 border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}images/amboss-logo.png`}
                alt="Amboss"
                className="h-7 w-auto"
                width={140}
                height={28}
                loading="lazy"
              />
            </Link>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              3D printing and rapid prototyping for functional parts, fixtures, and small-batch production.
            </p>
            <div className="flex items-center gap-2 pt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-700 transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Navigation</h3>
            <ul className="mt-3 space-y-2 text-xs">
              {links.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="text-zinc-400 hover:text-white transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <nav aria-label="Legal and Policies" className="footer-policies mt-6">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Policies</h3>
              <ul className="mt-3 space-y-2 text-xs">
                {POLICY_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="text-zinc-400 hover:text-white transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Contact</h3>
            <p className="text-xs text-zinc-300">
              <strong className="font-medium">{company}</strong> ({SITE.legalForm})
            </p>
            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <span aria-hidden="true" className="mt-0.5 text-zinc-400"><IconMail /></span>
              <a href={`mailto:${email}`} className="hover:text-white break-all">{email}</a>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <span aria-hidden="true" className="mt-0.5 text-zinc-400"><IconPhone /></span>
              <p>
                <a href={`tel:${phone}`} className="hover:text-white">{phoneDisplay}</a>{" "}
                ({phoneLocal}){" "}
                <a href={`https://wa.me/${phone.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">WhatsApp</a>
              </p>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <span aria-hidden="true" className="mt-0.5 text-zinc-400"><IconMap /></span>
              <address className="not-italic whitespace-pre-line">
                {addressLines.join("\n")}
              </address>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-800/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4 text-xs text-zinc-400 font-mono flex-wrap gap-2">
          <p>© {new Date().getFullYear()} {company}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-zinc-300 cursor-pointer"
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
