
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  MapPin,
  Mail,
  Phone,
  Globe,
  ShieldCheck,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "Contact", path: "/contact" },
];

const portalLinks = [
  { name: "Login Portal", path: "/login" },
  { name: "Student Portal", path: "/login" },
  { name: "Hostel Admin Portal", path: "/login" },
  { name: "Caretaker Portal", path: "/login" },
  { name: "Security Portal", path: "/login" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#0B1F3A] text-white">

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:px-10">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND SECTION */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                <ShieldCheck
                  size={28}
                  className="text-[#123C78]"
                />
              </div>

              <div>
                <h2 className="text-lg font-extrabold tracking-wide">
                  HOSTEL OUTPASS
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200">
                  Management System
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-blue-100/70">
              A smart and secure digital platform for managing
              hostel outpass requests, parent verification,
              approvals and gate transactions.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <GraduationCap
                size={18}
                className="text-[#D6B36A]"
              />
              <span className="text-xs font-semibold text-blue-100">
                AITAM Tekkali
              </span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-blue-100/70 transition hover:translate-x-1 hover:text-white"
                  >
                    <ArrowRight
                      size={14}
                      className="text-[#D6B36A] opacity-0 transition group-hover:opacity-100"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PORTAL LINKS */}
          <div>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-wider text-white">
              Portal Access
            </h3>

            <ul className="space-y-4">
              {portalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-blue-100/70 transition hover:translate-x-1 hover:text-white"
                  >
                    <ArrowRight
                      size={14}
                      className="text-[#D6B36A] opacity-0 transition group-hover:opacity-100"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-wider text-white">
              Contact Information
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[#D6B36A]"
                />
                <p className="text-sm leading-6 text-blue-100/70">
                  Aditya Institute of Technology and Management,
                  Tekkali, Andhra Pradesh, India.
                </p>
              </div>

              <a
                href="mailto:info@adityatekkali.edu.in"
                className="flex items-center gap-3 text-sm text-blue-100/70 transition hover:text-white"
              >
                <Mail
                  size={18}
                  className="shrink-0 text-[#D6B36A]"
                />
                info@adityatekkali.edu.in
              </a>

              <a
                href="https://adityatekkali.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-blue-100/70 transition hover:text-white"
              >
                <Globe
                  size={18}
                  className="shrink-0 text-[#D6B36A]"
                />
                Official College Website
                <ExternalLink size={13} />
              </a>

              <div className="flex items-center gap-3 text-sm text-blue-100/70">
                <Phone
                  size={18}
                  className="shrink-0 text-[#D6B36A]"
                />
                College Contact
              </div>

            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-12 border-t border-white/10" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

          <p className="text-center text-xs leading-6 text-blue-100/60 md:text-left">
            © {currentYear} Hostel Outpass Management System.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/"
              className="text-xs text-blue-100/60 transition hover:text-white"
            >
              Home
            </Link>

            <Link
              to="/contact"
              className="text-xs text-blue-100/60 transition hover:text-white"
            >
              Support
            </Link>

            <a
              href="https://adityatekkali.edu.in/"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-blue-100/60 transition hover:text-white"
            >
              AITAM Website
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white hover:text-[#123C78]"
          >
            <ArrowUp size={18} />
          </button>

        </div>
      </div>
    </footer>
  );
}
