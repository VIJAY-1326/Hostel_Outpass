
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  ShieldCheck,
  QrCode,
  ScanLine,
  Bell,
  Clock3,
  Users,
  CheckCircle2,
  LockKeyhole,
  History,
  UserCheck,
  Building2,
  Fingerprint,
  Activity,
  Zap,
  GraduationCap,
} from "lucide-react";

/* =========================================
   ANIMATION COMPONENT
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   DATA
========================================= */

const capabilities = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Digital Outpass Applications",
    description:
      "Students can submit hourly outpass and house visit applications through a simple digital process.",
    tag: "STUDENT EXPERIENCE",
    color: "bg-indigo-50 text-indigo-600",
    wide: true,
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Parent OTP Verification",
    description:
      "A verification step helps confirm parent authorization before an application proceeds.",
    tag: "VERIFICATION",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    number: "03",
    icon: QrCode,
    title: "Dynamic QR Access",
    description:
      "Approved outpasses can generate QR codes for gate-level verification.",
    tag: "SMART ACCESS",
    color: "bg-violet-50 text-violet-600",
  },
  {
    number: "04",
    icon: ScanLine,
    title: "Gate Check-in & Check-out",
    description:
      "Security staff can scan approved QR codes and record student exit and return transactions.",
    tag: "GATE MANAGEMENT",
    color: "bg-cyan-50 text-cyan-700",
    wide: true,
  },
  {
    number: "05",
    icon: Bell,
    title: "Status Notifications",
    description:
      "Keep users informed about important application and approval updates.",
    tag: "COMMUNICATION",
    color: "bg-amber-50 text-amber-600",
  },
  {
    number: "06",
    icon: History,
    title: "Complete Activity History",
    description:
      "Maintain organized records of applications, approvals and gate transactions.",
    tag: "RECORD MANAGEMENT",
    color: "bg-rose-50 text-rose-600",
  },
];

const workflow = [
  {
    number: "01",
    title: "Application",
    detail: "Student submits an outpass request.",
    icon: ClipboardList,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    number: "02",
    title: "Verification",
    detail: "Parent OTP verification is completed.",
    icon: Fingerprint,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    number: "03",
    title: "Approval",
    detail: "Authorized staff reviews the request.",
    icon: UserCheck,
    color: "bg-violet-100 text-violet-700",
  },
  {
    number: "04",
    title: "QR Generation",
    detail: "QR access is created after approval.",
    icon: QrCode,
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    number: "05",
    title: "Gate Transaction",
    detail: "Security records checkout and check-in.",
    icon: ScanLine,
    color: "bg-amber-100 text-amber-700",
  },
];

const roleFeatures = [
  {
    icon: GraduationCap,
    title: "Student Portal",
    description:
      "Apply for outpasses, view request status, access approved QR codes and check personal history.",
    features: [
      "Apply for hourly outpass",
      "House visit applications",
      "QR code access",
      "Request history",
    ],
  },
  {
    icon: Building2,
    title: "Hostel Administration",
    description:
      "Manage hostel-level requests, student records, caretaker assignments and approval activities.",
    features: [
      "Request management",
      "Student management",
      "Approval records",
      "Reports and analytics",
    ],
  },
  {
    icon: Users,
    title: "Caretaker Portal",
    description:
      "Review assigned student requests and process verification and approval activities.",
    features: [
      "Assigned requests",
      "OTP verification",
      "Approval history",
      "Late return monitoring",
    ],
  },
  {
    icon: ScanLine,
    title: "Gate Security Portal",
    description:
      "Verify QR codes and maintain student gate movement transactions.",
    features: [
      "QR scanning",
      "Checkout records",
      "Check-in records",
      "Transaction history",
    ],
  },
];

/* =========================================
   PRODUCT PREVIEW
========================================= */

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[510px]">
      <div className="absolute -inset-8 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white bg-white shadow-2xl">

        {/* Browser Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#292B5E] text-white">
              <Building2 size={16} />
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800">
                Outpass Portal
              </p>
              <p className="text-[9px] text-slate-400">
                Student workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[9px] font-semibold text-emerald-700">
              Active
            </span>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="bg-[#F8F9FC] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-indigo-500">
                Dashboard Overview
              </p>

              <h3 className="mt-2 text-xl font-bold text-slate-800">
                Welcome back!
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Your outpass activity at a glance
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <GraduationCap size={21} />
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-100 bg-white p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <ClipboardList size={17} />
              </div>

              <p className="mt-4 text-[10px] text-slate-400">
                My Applications
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                Requests
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <QrCode size={17} />
              </div>

              <p className="mt-4 text-[10px] text-slate-400">
                Approved Access
              </p>

              <p className="mt-1 text-lg font-bold text-slate-800">
                My QR
              </p>
            </div>
          </div>

          {/* Activity */}
          <div className="mt-4 rounded-xl border border-slate-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-700">
                Recent Activity
              </p>

              <span className="text-[9px] font-semibold text-indigo-500">
                View history
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-slate-700">
                  Outpass Approved
                </p>

                <p className="mt-1 text-[9px] text-slate-400">
                  Verification completed
                </p>
              </div>

              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-700">
                Approved
              </span>
            </div>
          </div>

          {/* QR Status */}
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#292B5E] p-4 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-indigo-200">
              <QrCode size={21} />
            </div>

            <div className="flex-1">
              <p className="text-xs font-bold">QR Access Ready</p>
              <p className="mt-1 text-[9px] text-indigo-100/70">
                Available after request approval
              </p>
            </div>

            <ArrowUpRight size={17} className="text-indigo-200" />
          </div>
        </div>
      </div>

      {/* Floating Notification */}
      
    </div>
  );
}

/* =========================================
   SECTION TITLE
========================================= */

function SectionTitle({ label, title, description, light = false }) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-[10px] font-bold uppercase tracking-[0.22em] ${
          light ? "text-indigo-300" : "text-indigo-600"
        }`}
      >
        {label}
      </p>

      <h2
        className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#252653]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-sm leading-8 sm:text-base ${
            light ? "text-indigo-100/70" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* =========================================
   FEATURES PAGE
========================================= */

export default function Features() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F4F5FC] px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-32 lg:px-10">
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -bottom-44 left-0 h-[420px] w-[420px] rounded-full bg-cyan-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
          >
           

            <h1 className="mt-7 max-w-[600px] text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-[#252653] sm:text-5xl lg:text-[58px]">
              Everything you need.
              <span className="mt-2 block text-indigo-600">
                One connected platform.
              </span>
            </h1>

            <p className="mt-6 max-w-[520px] text-sm leading-8 text-slate-500 sm:text-base">
              Explore the tools that simplify hostel outpass
              applications, verification, approvals and campus
              gate management.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-3 rounded-lg bg-[#292B5E] px-6 py-4 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700"
              >
                Explore Portal
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-4 text-xs font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
              >
                How It Works
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Role-based access
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Digital records
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <ProductPreview />
          </motion.div>
        </div>
      </section>

      {/* BENTO GRID */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionTitle
                label="Core Capabilities"
                title="Powerful features. Simple experiences."
                description="A collection of connected tools designed to support every stage of hostel outpass management."
              />

              <p className="max-w-[220px] text-xs leading-6 text-slate-400 md:mb-2">
                Built to simplify daily operations and improve coordination.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.number}
                  delay={index * 0.06}
                  className={item.wide ? "lg:col-span-2" : ""}
                >
                  <motion.article
                    whileHover={{ y: -5 }}
                    className={`group relative flex h-full min-h-[245px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-[0_20px_55px_rgba(39,45,100,0.08)] sm:p-7 ${
                      item.wide ? "lg:flex-row lg:items-center lg:gap-8" : ""
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={23} />
                    </div>

                    <div className="mt-6 flex-1">
                      <p className="text-[9px] font-bold tracking-[0.18em] text-slate-400">
                        {item.tag}
                      </p>

                      <h3 className="mt-3 text-lg font-bold leading-snug text-[#252653]">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <span className="absolute right-6 top-6 text-[10px] font-bold tracking-widest text-slate-300">
                      {item.number}
                    </span>

                    <div className="absolute bottom-6 right-6 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white">
                      <ArrowUpRight size={15} />
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-[#F4F5FA] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <SectionTitle
                label="Connected Workflow"
                title="From request to return."
                description="Each stage connects to the next, helping authorized users follow a structured outpass process."
              />

              <div className="flex items-end lg:justify-end">
                <Link
                  to="/how-it-works"
                  className="mb-1 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 transition hover:text-[#252653]"
                >
                  View Complete Process
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="absolute left-[8%] right-[8%] top-8 hidden h-px border-t border-dashed border-indigo-300 lg:block" />

            {workflow.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="relative z-10 h-full rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
                  >
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color}`}
                    >
                      <Icon size={25} />
                    </div>

                    <p className="mt-6 text-[10px] font-bold tracking-widest text-indigo-500">
                      STEP {item.number}
                    </p>

                    <h3 className="mt-2 text-base font-bold text-[#252653]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                      {item.detail}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section className="bg-[#20224D] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <Reveal>
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="absolute inset-8 rounded-full bg-indigo-500/20 blur-3xl" />

              <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">

                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-indigo-300">
                      Access Verification
                    </p>

                    <h3 className="mt-2 text-lg font-bold">
                      Gate Security
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-indigo-200">
                    <ScanLine size={22} />
                  </div>
                </div>

                <div className="mt-7 flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.04] p-7 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-indigo-300/30 bg-indigo-400/10 text-indigo-200">
                    <QrCode size={65} strokeWidth={1.5} />
                  </div>

                  <p className="mt-5 text-sm font-bold">
                    QR Verification
                  </p>

                  <p className="mt-2 max-w-xs text-xs leading-6 text-indigo-100/60">
                    Verify approved student access at the campus gate.
                  </p>

                  <div className="mt-5 flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-2 text-[10px] font-semibold text-emerald-300">
                    <CheckCircle2 size={14} />
                    Verification workflow
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <LockKeyhole size={19} className="text-indigo-300" />
                    <p className="mt-3 text-xs font-semibold">
                      Secure access
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <History size={19} className="text-indigo-300" />
                    <p className="mt-3 text-xs font-semibold">
                      Transaction records
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <SectionTitle
              light
              label="Security & Accountability"
              title="A controlled process at every checkpoint."
              description="The platform combines parent verification, authorized approvals and QR-based gate transactions to support an organized access workflow."
            />

            <div className="mt-9 space-y-5">
              {[
                {
                  icon: Fingerprint,
                  title: "Parent OTP verification",
                  detail: "Verify parent authorization during the request process.",
                },
                {
                  icon: UserCheck,
                  title: "Authorized approvals",
                  detail: "Only designated staff process requests within their permissions.",
                },
                {
                  icon: ScanLine,
                  title: "Gate transaction records",
                  detail: "Record student checkout and check-in activities.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-200">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-indigo-100/60">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ROLE BASED FEATURES */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionTitle
              label="Role-Based Experience"
              title="The right tools for every user."
              description="Each portal is organized around the responsibilities of its users."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {roleFeatures.map((role, index) => {
              const Icon = role.icon;

              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -4 }}
                    className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-xl sm:p-8"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <Icon size={23} />
                      </div>

                      <span className="text-[10px] font-bold tracking-widest text-slate-300">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#252653]">
                      {role.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                      {role.description}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {role.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2
                            size={15}
                            className="shrink-0 text-emerald-600"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECORD MANAGEMENT */}
      <section className="bg-[#F4F5FA] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal>
            <SectionTitle
              label="Centralized Records"
              title="Keep every important activity organized."
              description="A connected record system helps authorized users access relevant application and movement information."
            />

            <div className="mt-8 space-y-4">
              {[
                "Application and approval history",
                "QR generation and verification records",
                "Gate checkout and check-in transactions",
                "Late return monitoring and audit records",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 size={15} />
                  </div>

                  <p className="text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-500">
                    Activity Center
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-[#252653]">
                    Record Categories
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Activity size={21} />
                </div>
              </div>

              {[
                {
                  icon: ClipboardList,
                  title: "Outpass Applications",
                  detail: "Request records and status",
                },
                {
                  icon: ShieldCheck,
                  title: "Approval Activities",
                  detail: "Verification and decisions",
                },
                {
                  icon: QrCode,
                  title: "QR Records",
                  detail: "Generated access records",
                },
                {
                  icon: History,
                  title: "Gate Transactions",
                  detail: "Checkout and check-in history",
                },
                {
                  icon: Clock3,
                  title: "Late Returns",
                  detail: "Return monitoring records",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-4 py-4 ${
                      index !== 4 ? "border-b border-slate-100" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-800">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.detail}
                      </p>
                    </div>

                    <ArrowUpRight size={16} className="text-slate-300" />
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#292B5E] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-28 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-indigo-300">
                  Ready to Explore?
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  A better way to manage hostel outpasses.
                </h2>

                <p className="mt-4 text-sm leading-7 text-indigo-100/70">
                  Explore the portal and experience a connected digital outpass workflow.
                </p>
              </div>

              <Link
                to="/login"
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-white px-7 py-4 text-sm font-bold text-[#292B5E] transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-50"
              >
                Access Portal
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

    </main>
  );
}
