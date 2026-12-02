
import { Link } from "react-router-dom";
import {
  GraduationCap,
  MapPin,
  ArrowUpRight,
  Globe,
  Mail,
  ShieldCheck,
  BookOpen,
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

function FooterLink({ to, children }) {
  return (
    <li>
      <Link
        to={to}
        className="group inline-flex items-center gap-2 text-sm text-slate-300 transition-colors duration-200 hover:text-[#E3C98F]"
      >
        <span className="h-px w-0 bg-[#D6B878] transition-all duration-300 group-hover:w-3" />
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B1D33] text-white">

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-10">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND */}
          <div className="lg:pr-8">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#D6B878] text-[#102743]">
                <GraduationCap size={27} />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide text-white">
                  AITAM
                </h2>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#D6B878]">
                  Hostel Outpass System
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-7 text-slate-300">
              A centralized digital platform for managing hostel
              outpass applications, parent verification, staff
              approvals and secure gate transactions.
            </p>

            <a
              href="https://adityatekkali.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#E3C98F] transition-all duration-300 hover:border-[#D6B878] hover:bg-[#D6B878] hover:text-[#102743]"
            >
              <Globe size={15} />
              Official Website
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E3C98F]">
              Quick Links
            </h3>

            <div className="mt-7 h-px w-9 bg-[#D6B878]" />

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <FooterLink key={link.label} to={link.path}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* USER PORTALS */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E3C98F]">
              User Portals
            </h3>

            <div className="mt-7 h-px w-9 bg-[#D6B878]" />

            <ul className="mt-6 space-y-4">
              {portalLinks.map((link) => (
                <FooterLink key={link.label} to={link.path}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E3C98F]">
              Contact Information
            </h3>

            <div className="mt-7 h-px w-9 bg-[#D6B878]" />

            <div className="mt-6 flex items-start gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-[#D6B878]" />

              <p className="text-sm leading-7 text-slate-300">
                Aditya Institute of Technology and Management,
                Tekkali, Andhra Pradesh, India.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <BookOpen size={19} className="mt-1 shrink-0 text-[#D6B878]" />

              <p className="text-sm leading-7 text-slate-300">
                Academic and institutional information.
              </p>
            </div>

            <a
              href="https://adityatekkali.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E3C98F] transition hover:text-white"
            >
              Visit AITAM
              <ArrowUpRight size={16} />
            </a>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="my-12 h-px bg-white/15" />

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

          <p className="text-xs leading-6 text-slate-400">
            © {new Date().getFullYear()} AITAM Hostel Outpass
            Management System. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/" className="text-xs text-slate-400 transition hover:text-white">
              Home
            </Link>

            <Link to="/about" className="text-xs text-slate-400 transition hover:text-white">
              About
            </Link>

            <Link to="/contact" className="text-xs text-slate-400 transition hover:text-white">
              Contact
            </Link>

            <Link to="/login" className="text-xs font-semibold text-[#E3C98F] transition hover:text-white">
              Login
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
