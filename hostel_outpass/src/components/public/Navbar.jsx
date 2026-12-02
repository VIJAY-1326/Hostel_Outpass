
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

const AITAM_LOGO =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgqtxvkykqfc3CJMfQ9sUBkAET4p-E5-j-KRgOqpkk_w&s";

const COLLEGE_LOGO =
  "https://adityatekkali.edu.in/partials/silver512l-removebg-preview.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">

      {/* Top Information Bar */}
     

      {/* Main Navbar */}
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo and Branding */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex min-w-0 items-center gap-2.5"
        >
          <img
            src={AITAM_LOGO}
            alt="AITAM Logo"
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
          />

          <div className="hidden h-10 w-px bg-slate-200 sm:block" />

          <img
            src={COLLEGE_LOGO}
            alt="College Emblem"
            className="hidden h-11 w-11 shrink-0 object-contain sm:block"
          />

          <div className="min-w-0">
            <h1 className="truncate text-sm font-extrabold tracking-wide text-[#123C78] sm:text-base">
              AITAM
            </h1>

            <p className="hidden max-w-[210px] text-[9px] font-medium leading-tight text-slate-500 sm:block sm:text-[10px]">
              Aditya Institute of Technology and Management
            </p>

            <p className="text-[10px] font-semibold text-slate-500 sm:hidden">
              Hostel Outpass Portal
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `relative rounded-lg px-3 py-2 text-[13px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-[#123C78]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#123C78]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Login Button */}
        <div className="hidden lg:block">
          <Link
            to="/login"
            className="group flex items-center gap-2 rounded-lg bg-[#123C78] px-5 py-3 text-xs font-bold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0D2F60] hover:shadow-lg"
          >
            Login Portal
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#123C78] transition hover:bg-blue-50 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[440px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="space-y-1 px-4 py-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-blue-50 text-[#123C78]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#123C78]"
                }`
              }
            >
              {link.name}
              <ChevronDown
                size={15}
                className="-rotate-90 opacity-50"
              />
            </NavLink>
          ))}

          <Link
            to="/login"
            onClick={closeMobileMenu}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0D2F60]"
          >
            Login Portal
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
