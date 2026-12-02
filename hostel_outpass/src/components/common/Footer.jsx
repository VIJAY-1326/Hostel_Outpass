
import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-200">
      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 lg:gap-12">

          {/* Institution Branding */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-5">
              {/* AITAM Logo 1 */}
              <div className="w-[76px] h-[76px] flex items-center justify-center rounded-xl border border-slate-100 bg-white p-2">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgqtxvkykqfc3CJMfQ9sUBkAET4p-E5-j-KRgOqpkk_w&s"
                  alt="AITAM Institution Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* AITAM Logo 2 */}
              <div className="w-[76px] h-[76px] flex items-center justify-center rounded-xl border border-slate-100 bg-white p-2">
                <img
                  src="https://adityatekkali.edu.in/partials/silver512l-removebg-preview.png"
                  alt="Aditya Institution Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#123C78] leading-tight">
                  AITAM
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Aditya Institute of Technology and Management
                </p>
                <span className="inline-block text-[10px] tracking-wider uppercase text-slate-400 mt-1">
                  Tekkali, Andhra Pradesh
                </span>
              </div>
            </div>

            <h3 className="text-sm font-bold text-slate-800 mb-2">
              Hostel Outpass Management System
            </h3>

           

            <div className="flex items-center gap-2 mt-5 text-xs text-[#123C78] font-medium">
              <ShieldCheck size={16} />
              <span>Smart Campus Management</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-5">
              QUICK LINKS
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/login"
                  className="text-sm text-slate-500 hover:text-[#123C78] transition-colors"
                >
                  Login Portal
                </Link>
              </li>

              <li>
                <a
                  href="https://adityatekkali.edu.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-500 hover:text-[#123C78] transition-colors inline-flex items-center gap-1"
                >
                  Institution Website <ExternalLink size={13} />
                </a>
              </li>

              <li>
                <a
                  href="https://adityatekkali.edu.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-500 hover:text-[#123C78] transition-colors"
                >
                  About AITAM
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-5">
              INSTITUTION
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="text-[#123C78] mt-0.5 shrink-0" />
                <p className="text-sm text-slate-500 leading-5">
                  Aditya Institute of Technology and Management,
                  Tekkali, Andhra Pradesh, India.
                </p>
              </div>

              <a
                href="https://adityatekkali.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-slate-500 hover:text-[#123C78] transition-colors"
              >
                <ExternalLink size={16} className="text-[#123C78] shrink-0" />
                Official Website
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 mt-9 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-400 text-center md:text-left">
              © {currentYear} AITAM. All rights reserved.
            </p>

            <p className="text-xs text-slate-400 text-center">
              Hostel Outpass Management System
            </p>

            <p className="text-xs font-medium text-[#123C78]">
              Designed for Smart Campus
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
