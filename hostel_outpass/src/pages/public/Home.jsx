
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  ClipboardList,
  ShieldCheck,
  QrCode,
  ScanLine,
  CheckCircle2,
  Bell,
  History,
  Menu,
  CalendarDays,
  Users,
} from "lucide-react";

/* =========================================
   DATA
========================================= */

const features = [
  {
    icon: ClipboardList,
    title: "Easy Applications",
    description:
      "Apply for hourly outpasses and house visits through a simple digital process.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Verification",
    description:
      "Parent OTP verification and authorized staff approval.",
  },
  {
    icon: QrCode,
    title: "QR-Based Access",
    description:
      "Get a QR code after approval for secure gate verification.",
  },
];

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Apply",
    description: "Submit your outpass request online.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Verify",
    description: "Complete parent OTP verification.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Approve",
    description: "Authorized staff reviews your request.",
  },
  {
    number: "04",
    icon: QrCode,
    title: "Access",
    description: "Use your approved QR code at the gate.",
  },
];

const roles = [
  {
    icon: GraduationCap,
    title: "Students",
    description:
      "Submit requests, track approvals and access QR codes.",
  },
  {
    icon: Users,
    title: "Caretakers",
    description:
      "Review assigned requests and manage verification.",
  },
  {
    icon: ShieldCheck,
    title: "Hostel Admins",
    description:
      "Manage hostel-level requests and approvals.",
  },
  {
    icon: ScanLine,
    title: "Gate Security",
    description:
      "Verify QR codes and record student movements.",
  },
];

/* =========================================
   REVEAL ANIMATION
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   DASHBOARD PREVIEW
========================================= */

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-[455px]"
    >
      <div className="overflow-hidden rounded-xl border border-white/60 bg-white shadow-[0_24px_65px_rgba(8,10,40,0.25)]">

        {/* Browser bar */}
        <div className="flex h-10 items-center justify-between border-b border-slate-100 bg-[#FAFAFC] px-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ED929C]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9C56D]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#83C6A2]" />
          </div>

          <div className="h-4 w-24 rounded-full bg-slate-200/70" />

          <Menu size={16} className="text-slate-400" />
        </div>

        {/* Dashboard body */}
        <div className="p-5 sm:p-6">

          {/* Heading */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#7772D8]">
                Student Dashboard
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#202449]">
                Welcome, Student
              </h3>

              <p className="mt-1 text-[10px] text-slate-400">
                Manage your hostel outpass requests
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0EFFF] text-[#716BD2]">
              <GraduationCap size={20} />
            </div>
          </div>

          {/* Summary cards */}
          <div className="mt-5 grid grid-cols-2 gap-3">

            <div className="rounded-lg border border-[#EAE9F8] bg-[#F7F6FF] p-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#716BD2]">
                <ClipboardList size={17} />
              </div>

              <p className="mt-3 text-[10px] text-slate-500">
                Outpass Requests
              </p>

              <p className="mt-1 text-base font-bold text-[#202449]">
                My Requests
              </p>
            </div>

            <div className="rounded-lg border border-[#E4ECF7] bg-[#F4F8FE] p-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#5889C7]">
                <QrCode size={17} />
              </div>

              <p className="mt-3 text-[10px] text-slate-500">
                Approved Access
              </p>

              <p className="mt-1 text-base font-bold text-[#202449]">
                My QR
              </p>
            </div>
          </div>

          {/* Recent request */}
          <div className="mt-4 rounded-lg border border-slate-100 p-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#202449]">
                Recent Request
              </h4>

              <span className="rounded-full bg-[#EAF7EF] px-2.5 py-1 text-[9px] font-semibold text-[#27875A]">
                Approved
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0EFFF] text-[#716BD2]">
                <CalendarDays size={17} />
              </div>

              <div className="flex-1">
                <p className="text-[11px] font-semibold text-[#202449]">
                  Outpass Application
                </p>

                <p className="mt-1 text-[9px] text-slate-400">
                  Request status updated
                </p>
              </div>

              <CheckCircle2 size={18} className="text-[#38A477]" />
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-full rounded-full bg-[#7772D8]" />
            </div>
          </div>

          {/* Dashboard footer */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-[9px] text-slate-400">
              Hostel Outpass Portal
            </span>

            <span className="flex items-center gap-1.5 text-[9px] font-semibold text-[#27875A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38A477]" />
              System Active
            </span>
          </div>
        </div>
      </div>

      {/* Floating QR card */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-4 -right-3 flex items-center gap-2 rounded-lg border border-slate-100 bg-white px-3 py-2.5 shadow-lg"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0EFFF] text-[#716BD2]">
          <QrCode size={18} />
        </div>

        <div>
          <p className="text-[10px] font-bold text-[#202449]">
            QR Generated
          </p>

          <p className="mt-1 text-[9px] text-slate-400">
            Ready for verification
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#7772D8]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#252653] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

/* =========================================
   HOME PAGE
========================================= */

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION - EXACT 80VH
      ====================================== */}

      <section className="relative isolate h-[80vh] w-full overflow-hidden bg-[#252653] text-white">

        {/* Background lighting */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_30%,rgba(115,109,210,0.20),transparent_45%),radial-gradient(ellipse_at_85%_70%,rgba(120,112,210,0.14),transparent_45%)]" />

        {/* Background grid */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* MAIN CONTENT */}
        <div className="relative z-20 mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-[150px] pt-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:px-10">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-20 flex w-full max-w-[570px] flex-col justify-center"
          >

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C4C0FF]">
                AITAM · Hostel Outpass Management
              </p>
            </div>

            {/* Main title */}
            <h1 className="max-w-[570px] text-[36px] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[52px] xl:text-[58px]">
              A Smarter Way
              
              to Manage the <br></br>
              
              <span className="text-[#AAA5FF]">
              Student Outpasses.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-[510px] text-sm leading-7 text-indigo-100/75 sm:text-[15px] sm:leading-8">
              A connected digital platform bringing students,
              parents, hostel administrators and gate security
              together for a more organized outpass process.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-2.5 rounded-md border border-white/25 bg-white/[0.04] px-6 py-3.5 text-[11px] font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#AAA5FF] hover:bg-[#7772D8] sm:text-xs"
              >
                <GraduationCap size={17} />
                Login Portal

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2.5 rounded-md border border-white/20 bg-white/10 px-6 py-3.5 text-[11px] font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:text-xs"
              >
                Explore Workflow

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* Highlights */}
           
          </motion.div>

          {/* RIGHT DASHBOARD */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: "easeOut",
            }}
            className="relative z-20 hidden w-full items-center justify-center sm:flex"
          >
            <div className="w-full max-w-[455px]">
              <DashboardPreview />
            </div>
          </motion.div>
        </div>

        {/* MOBILE DASHBOARD PREVIEW */}
        <div className="absolute bottom-[100px] right-5 z-20 w-[125px] sm:hidden">
          <div className="rounded-lg border border-white/30 bg-white p-3 text-[#252653] shadow-xl">
            <div className="flex items-center justify-between">
              <QrCode size={20} className="text-[#716BD2]" />
              <CheckCircle2 size={15} className="text-emerald-600" />
            </div>

            <p className="mt-3 text-[10px] font-bold">
              Student Portal
            </p>

            <p className="mt-1 text-[9px] text-slate-400">
              QR verification
            </p>
          </div>
        </div>

        {/* DEEP DOUBLE CURVE */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 w-full leading-[0]">
          <svg
            viewBox="0 0 1440 190"
            preserveAspectRatio="none"
            className="block h-[105px] w-full sm:h-[125px] lg:h-[140px]"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Lavender outer wave */}
            <path
              d="M0 115 C200 165 420 185 720 180 C1020 175 1240 145 1440 105 L1440 190 L0 190 Z"
              fill="#AAA5FF"
            />

            {/* White inner wave */}
            <path
              d="M0 137 C200 178 420 190 720 188 C1020 186 1240 160 1440 127 L1440 190 L0 190 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* =====================================
          ABOUT SECTION
      ====================================== */}

      <section className="bg-white px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

          <Reveal>
            <SectionHeading
              eyebrow="About the Platform"
              title="One platform for a more organized hostel experience."
              description="The Hostel Outpass Management System simplifies the complete outpass journey with digital applications, parent verification, authorized approvals and QR-based gate transactions."
            />

            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#625DC4] transition hover:text-[#252653]"
            >
              Learn More
              <ArrowRight size={17} />
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-[#A9A3F4] hover:shadow-lg"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0EFFF] text-[#716BD2]">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-5 text-sm font-bold text-[#252653]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          WORKFLOW SECTION
      ====================================== */}

      <section className="bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="How It Works"
                title="A clear process at every step."
                description="From submitting an application to returning to the hostel, every stage is organized."
              />

              <Link
                to="/how-it-works"
                className="mb-12 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#625DC4] transition hover:text-[#252653]"
              >
                Full Workflow
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#A9A3F4] hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-bold tracking-widest text-[#A5A1E8]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[#252653]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          USER ROLES
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="User Portals"
              title="Designed for every role."
              description="A role-based system that provides the right access to the right users."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => {
              const Icon = role.icon;

              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full border-t-2 border-[#AAA5FF] bg-[#FAFAFC] p-6 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 font-bold text-[#252653]">
                      {role.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {role.description}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          PLATFORM BENEFITS
      ====================================== */}

      <section className="bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal>
            <SectionHeading
              eyebrow="Platform Benefits"
              title="More visibility. Better coordination."
              description="Keep request information, verification status and gate transactions organized in one place."
            />

            <div className="mt-8 space-y-5">
              {[
                [
                  "Request History",
                  "Access previous applications and their recorded status.",
                ],
                [
                  "Notifications",
                  "Stay informed about important request updates.",
                ],
                [
                  "Gate Records",
                  "Maintain check-in and check-out transaction history.",
                ],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-4">
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFEEFF] text-[#716BD2]">
                    <CheckCircle2 size={17} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#252653]">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#7772D8]">
                    System Overview
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-[#252653]">
                    Activity Management
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                  <History size={21} />
                </div>
              </div>

              {[
                {
                  icon: ClipboardList,
                  title: "Outpass Requests",
                  sub: "Application and status tracking",
                },
                {
                  icon: ShieldCheck,
                  title: "Approval Records",
                  sub: "Verification and decisions",
                },
                {
                  icon: ScanLine,
                  title: "Gate Transactions",
                  sub: "Student check-in and check-out",
                },
                {
                  icon: Bell,
                  title: "Notifications",
                  sub: "Request and activity updates",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-4 py-5 ${
                      index !== 3 ? "border-b border-slate-100" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F2F1FF] text-[#716BD2]">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#252653]">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.sub}
                      </p>
                    </div>

                    <ArrowUpRight size={16} className="ml-auto text-slate-300" />
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          CALL TO ACTION
      ====================================== */}

      <section className="bg-[#252653] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#AAA5FF]">
              Get Started
            </p>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Experience a simpler outpass process.
            </h2>

            <p className="mt-3 text-sm text-indigo-100/70">
              Sign in with your assigned institutional account.
            </p>
          </div>

          <Link
            to="/login"
            className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-white px-7 py-4 text-sm font-bold text-[#252653] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5E3FF] hover:shadow-xl"
          >
            Access Portal

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

    </main>
  );
}
