
import { Link } from "react-router-dom";
import {
  GraduationCap,
  MapPin,
  ArrowUpRight,
  Globe,
  Building2,
  ShieldCheck,
} from "lucide-react";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Features", path: "/features" },
  { label: "How It Works", path: "/how-it-works" },
  { label: "Contact", path: "/contact" },
];

const portalLinks = [
  { label: "Student Portal", path: "/login" },
  { label: "Hostel Admin", path: "/login" },
  { label: "Caretaker Portal", path: "/login" },
  { label: "Gate Security", path: "/login" },
];

function FooterHeading({ children }) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold uppercase tracking-[0.13em] text-[#E87524]">
        {children}
      </h3>
      <div className="mt-3 h-[2px] w-9 bg-[#E87524]" />
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link
        to={to}
        className="group inline-flex items-center gap-2 text-[13px] text-slate-300 transition-colors duration-200 hover:text-[#F28A45]"
      >
        <span className="h-px w-0 bg-[#E87524] transition-all duration-300 group-hover:w-3" />
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#10243B] text-white">

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

        {/* MAIN FOOTER */}

        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* BRAND */}

          <div className="lg:pr-8">

            <Link to="/" className="inline-flex items-center gap-3">

              <GraduationCap
                size={37}
                strokeWidth={1.6}
                className="text-[#E87524]"
              />

              <div>
                <h2 className="text-xl font-bold tracking-wide text-white">
                  AITAM
                </h2>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Hostel Outpass System
                </p>
              </div>

            </Link>

            <p className="mt-6 text-[13px] leading-7 text-slate-300">
              A centralized digital platform for managing hostel
              outpass applications, parent verification, staff
              approvals and secure gate transactions.
            </p>

            <a
              href="https://adityatekkali.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all duration-300 hover:border-[#E87524] hover:bg-[#E87524] hover:text-white"
            >
              <Globe size={15} />
              Official Website
              <ArrowUpRight size={14} />
            </a>

          </div>

          {/* QUICK LINKS */}

          <div>

            <FooterHeading>
              Quick Links
            </FooterHeading>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <FooterLink key={link.label} to={link.path}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>

          </div>

          {/* USER PORTALS */}

          <div>

            <FooterHeading>
              User Portals
            </FooterHeading>

            <ul className="space-y-4">
              {portalLinks.map((link) => (
                <FooterLink key={link.label} to={link.path}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>

            

          </div>

          {/* CONTACT INFORMATION */}

          <div>

            <FooterHeading>
              Contact Information
            </FooterHeading>

            <div className="flex items-start gap-3">

              <MapPin
                size={18}
                className="mt-1 shrink-0 text-[#E87524]"
              />

              <p className="text-[13px] leading-7 text-slate-300">
                Aditya Institute of Technology and Management,
                Tekkali, Andhra Pradesh, India.
              </p>

            </div>

            <div className="mt-5 flex items-start gap-3">

              <Building2
                size={18}
                className="mt-1 shrink-0 text-[#E87524]"
              />

              <p className="text-[13px] leading-7 text-slate-300">
                Academic and institutional information.
              </p>

            </div>

            <div className="mt-5 flex items-start gap-3">

              <ShieldCheck
                size={18}
                className="mt-1 shrink-0 text-[#E87524]"
              />

              <p className="text-[13px] leading-7 text-slate-300">
                Secure hostel outpass administration.
              </p>

            </div>

            <a
              href="https://adityatekkali.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#F28A45] transition-colors hover:text-white"
            >
              Visit AITAM
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

        {/* COPYRIGHT SECTION */}

        <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">

          <p className="text-xs leading-6 text-slate-400">
            © {new Date().getFullYear()} AITAM Hostel Outpass
            Management System. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">

            <Link
              to="/"
              className="text-xs text-slate-400 transition hover:text-[#F28A45]"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="text-xs text-slate-400 transition hover:text-[#F28A45]"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-xs text-slate-400 transition hover:text-[#F28A45]"
            >
              Contact
            </Link>

            <Link
              to="/login"
              className="text-xs font-semibold text-[#E87524] transition hover:text-white"
            >
              Login
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
