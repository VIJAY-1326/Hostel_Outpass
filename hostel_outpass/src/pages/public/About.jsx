
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Users,
  Target,
  Eye,
  Zap,
  GraduationCap,
  ClipboardList,
  Smartphone,
  QrCode,
  ScanLine,
  Building2,
  LockKeyhole,
  CheckCircle2,
  Clock,
  History,
  UserCheck,
  Settings,
} from "lucide-react";

const objectives = [
  {
    icon: ClipboardList,
    title: "Digital Outpass Applications",
    description:
      "Provide students with a simple digital platform to submit and manage outpass requests.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Approval Process",
    description:
      "Support controlled request verification and approval by authorized hostel staff.",
  },
  {
    icon: Smartphone,
    title: "Parent OTP Verification",
    description:
      "Include parent consent verification through an OTP-based workflow.",
  },
  {
    icon: QrCode,
    title: "QR Code Management",
    description:
      "Generate QR codes for approved outpasses to support gate verification.",
  },
  {
    icon: ScanLine,
    title: "Gate Entry and Exit",
    description:
      "Maintain student check-out and check-in records through QR scanning.",
  },
  {
    icon: History,
    title: "Transparent Records",
    description:
      "Maintain outpass history and transaction records for authorized users.",
  },
];

const principles = [
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "Role-based access and controlled approval responsibilities.",
  },
  {
    icon: Zap,
    title: "Efficiency",
    description:
      "A structured digital workflow to reduce manual processing.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "Clear request statuses and accessible transaction history.",
  },
  {
    icon: Users,
    title: "Accountability",
    description:
      "Defined responsibilities for students, staff and security personnel.",
  },
];

const roles = [
  {
    icon: GraduationCap,
    title: "Students",
    description:
      "Apply for outpasses, track request status and access approved QR codes.",
  },
  {
    icon: Users,
    title: "Caretakers",
    description:
      "Review assigned requests and perform verification within their permissions.",
  },
  {
    icon: Building2,
    title: "Hostel Admins",
    description:
      "Manage hostel-level requests, students and related operations.",
  },
  {
    icon: ScanLine,
    title: "Gate Security",
    description:
      "Scan approved QR codes and record student check-in and check-out.",
  },
  {
    icon: Settings,
    title: "Super Admin",
    description:
      "Manage users, hostel configuration, permissions and institution-wide records.",
  },
];

export default function About() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5F8FD]">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2">
              <ShieldCheck size={15} className="text-[#123C78]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#123C78]">
                About Our System
              </span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Smarter Hostel
              <span className="block text-[#123C78]">
                Outpass Management
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
              A digital platform designed to organize hostel
              outpass applications, parent OTP verification,
              staff approvals and student gate transactions
              through a structured workflow.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#0D2F60]"
              >
                Explore Features
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-[#123C78] hover:text-[#123C78]"
              >
                View Workflow
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* SYSTEM OVERVIEW CARD */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-950/10 sm:p-9">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  System Overview
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  One Connected Platform
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <ShieldCheck size={25} />
              </div>
            </div>

            <div className="mt-7 space-y-5">
              {[
                {
                  icon: GraduationCap,
                  title: "Student Application",
                  text: "Submit and track outpass requests.",
                },
                {
                  icon: Smartphone,
                  title: "Parent Verification",
                  text: "Verify consent through OTP.",
                },
                {
                  icon: UserCheck,
                  title: "Staff Approval",
                  text: "Review and process requests.",
                },
                {
                  icon: QrCode,
                  title: "QR Verification",
                  text: "Generate and scan approved QR codes.",
                },
                {
                  icon: History,
                  title: "Transaction Records",
                  text: "Maintain check-in and check-out history.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-800">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.text}
                      </p>
                    </div>

                    <CheckCircle2
                      size={18}
                      className="ml-auto shrink-0 text-emerald-600"
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-xl bg-emerald-50 p-4">
              <p className="text-xs font-bold text-emerald-800">
                A structured and traceable outpass workflow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              Introduction
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Bringing Hostel Outpass Operations into One Place
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-500">
              Hostel Outpass Management System provides a
              centralized platform for handling student
              outpass activities. It connects students,
              parents, caretakers, hostel administrators
              and main gate security through defined
              responsibilities.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-500">
              From submitting a request to recording a
              student's return, the system organizes
              each stage and maintains the associated
              records for authorized users.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-[#123C78] p-7 text-white">
              <ClipboardList size={30} />
              <h3 className="mt-5 text-lg font-extrabold">
                Digital Requests
              </h3>
              <p className="mt-2 text-xs leading-6 text-blue-100">
                Structured application and request tracking.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F5F7FB] p-7 text-slate-900">
              <ShieldCheck size={30} className="text-[#123C78]" />
              <h3 className="mt-5 text-lg font-extrabold">
                Controlled Access
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Role-based responsibilities and permissions.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F5F7FB] p-7 text-slate-900">
              <QrCode size={30} className="text-[#123C78]" />
              <h3 className="mt-5 text-lg font-extrabold">
                QR Verification
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                QR-based gate verification for approved requests.
              </p>
            </div>

            <div className="rounded-3xl bg-[#123C78] p-7 text-white">
              <History size={30} />
              <h3 className="mt-5 text-lg font-extrabold">
                Activity History
              </h3>
              <p className="mt-2 text-xs leading-6 text-blue-100">
                Recorded request and gate transaction history.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              Our Direction
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Vision & Mission
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              The purpose behind creating a structured
              digital hostel outpass management experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#123C78]">
                <Eye size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-4 text-sm leading-8 text-slate-500">
                To provide a more organized, transparent
                and digitally managed hostel outpass
                process by connecting students and
                institutional staff through a unified platform.
              </p>
            </div>

            <div className="rounded-3xl bg-[#123C78] p-8 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Target size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold">
                Our Mission
              </h3>

              <p className="mt-4 text-sm leading-8 text-blue-100">
                To organize outpass applications, parent
                verification, authorized approvals and
                gate transactions while maintaining
                accessible and traceable records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              What We Aim to Do
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              System Objectives
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Core objectives of the Hostel Outpass
              Management System.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {objectives.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              Our Approach
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Principles That Guide the System
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#123C78]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-5 font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              System Users
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Designed for Every Role
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Each user has defined responsibilities
              within the outpass workflow.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              How It Works
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              From Request to Return
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: ClipboardList,
                title: "Apply",
                text: "Student submits an outpass request.",
              },
              {
                icon: Smartphone,
                title: "Verify",
                text: "Parent OTP verification takes place.",
              },
              {
                icon: UserCheck,
                title: "Approve",
                text: "Authorized staff reviews the request.",
              },
              {
                icon: QrCode,
                title: "Generate QR",
                text: "An approved request receives a QR code.",
              },
              {
                icon: ScanLine,
                title: "Gate Entry",
                text: "Security records check-out and check-in.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0D2F60]"
            >
              Explore Complete Workflow
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#123C78] px-6 py-14 text-center sm:px-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <GraduationCap size={28} />
          </div>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Explore the Hostel Outpass Portal
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Discover the features and workflow of the
            digital hostel outpass management platform.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:bg-blue-50"
            >
              Access Portal
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Contact Us
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
