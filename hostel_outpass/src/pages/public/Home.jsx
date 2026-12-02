
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  QrCode,
  Smartphone,
  Clock3,
  CheckCircle2,
  Users,
  Building2,
  GraduationCap,
  ClipboardCheck,
  ScanLine,
  BellRing,
  LockKeyhole,
  CalendarCheck,
  FileCheck2,
  Fingerprint,
  ChevronRight,
  Shield,
  Zap,
  CircleCheckBig,
} from "lucide-react";

const features = [
  {
    icon: ClipboardCheck,
    title: "Digital Outpass Requests",
    description:
      "Students can submit hourly outpass and house visit requests through a simple digital process.",
    color: "blue",
  },
  {
    icon: ShieldCheck,
    title: "Parent OTP Verification",
    description:
      "Verify parent consent through OTP verification before the authorized approval process.",
    color: "emerald",
  },
  {
    icon: QrCode,
    title: "Secure QR Codes",
    description:
      "Generate QR codes for approved outpasses to support secure gate verification.",
    color: "violet",
  },
  {
    icon: ScanLine,
    title: "Smart Gate Management",
    description:
      "Security staff can scan QR codes and record student check-out and check-in.",
    color: "amber",
  },
  {
    icon: BellRing,
    title: "Notifications & Updates",
    description:
      "Keep students and authorized staff informed about requests and approval status.",
    color: "pink",
  },
  {
    icon: Clock3,
    title: "Return Time Monitoring",
    description:
      "Track expected return times, actual returns and late-return records.",
    color: "cyan",
  },
];

const workflow = [
  {
    number: "01",
    icon: FileCheck2,
    title: "Submit Request",
    description:
      "Student submits an hourly outpass or house visit request.",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Parent Verification",
    description:
      "OTP is sent to the registered parent phone number.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Approval Process",
    description:
      "An authorized caretaker or hostel admin verifies and processes the request.",
  },
  {
    number: "04",
    icon: QrCode,
    title: "QR Generation",
    description:
      "A QR code becomes available after successful verification and approval.",
  },
  {
    number: "05",
    icon: ScanLine,
    title: "Gate Verification",
    description:
      "Security scans the QR code to record student exit and entry.",
  },
  {
    number: "06",
    icon: CalendarCheck,
    title: "Outpass Completed",
    description:
      "Return time is recorded and the outpass history is updated.",
  },
];

const roles = [
  {
    icon: ShieldCheck,
    title: "Super Admin",
    description:
      "Manage institution-wide users, hostels, gates, permissions and reports.",
    features: ["User Management", "Hostel Configuration", "Analytics & Reports"],
  },
  {
    icon: Building2,
    title: "Hostel Admin",
    description:
      "Manage assigned hostel students, verify requests and process approvals.",
    features: ["Outpass Approvals", "Student Management", "Hostel Reports"],
  },
  {
    icon: Users,
    title: "Caretaker",
    description:
      "Process assigned block requests and monitor student outpass activities.",
    features: ["OTP Verification", "Request Processing", "Student Monitoring"],
  },
  {
    icon: GraduationCap,
    title: "Student",
    description:
      "Apply for outpasses, track request status and access approved QR codes.",
    features: ["Apply for Outpass", "Track Requests", "My QR Code"],
  },
  {
    icon: ScanLine,
    title: "Main Gate Security",
    description:
      "Verify QR codes and record student check-out and check-in transactions.",
    features: ["QR Scanning", "Gate Transactions", "Return Records"],
  },
];

const benefits = [
  "Digital outpass application process",
  "Parent OTP verification workflow",
  "Role-based access and permissions",
  "QR-based gate verification",
  "Centralized outpass history",
  "Late-return monitoring",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  const colorStyles = {
    blue: "bg-blue-50 text-blue-700 group-hover:bg-blue-700",
    emerald: "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600",
    violet: "bg-violet-50 text-violet-700 group-hover:bg-violet-600",
    amber: "bg-amber-50 text-amber-700 group-hover:bg-amber-500",
    pink: "bg-pink-50 text-pink-700 group-hover:bg-pink-600",
    cyan: "bg-cyan-50 text-cyan-700 group-hover:bg-cyan-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
      <div
        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:text-white ${colorStyles[feature.color]}`}
      >
        <Icon size={23} />
      </div>

      <h3 className="text-base font-bold text-slate-900">
        {feature.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {feature.description}
      </p>

      <div className="mt-5 flex items-center gap-1 text-xs font-bold text-[#123C78]">
        System Feature
        <ArrowUpRight size={14} />
      </div>
    </div>
  );
}

function WorkflowCard({ item, index }) {
  const Icon = item.icon;

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
          <Icon size={22} />
        </div>

        <span className="text-3xl font-black text-slate-100">
          {item.number}
        </span>
      </div>

      <h3 className="text-base font-bold text-slate-900">
        {item.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {item.description}
      </p>
    </div>
  );
}

function RoleCard({ role }) {
  const Icon = role.icon;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#123C78] text-white transition-transform duration-300 group-hover:scale-110">
        <Icon size={23} />
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        {role.title}
      </h3>

      <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">
        {role.description}
      </p>

      <div className="my-5 h-px bg-slate-100" />

      <div className="space-y-3">
        {role.features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2 text-xs font-medium text-slate-600"
          >
            <CheckCircle2
              size={15}
              className="shrink-0 text-emerald-600"
            />
            {feature}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#F5F8FD]">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-blue-100/70 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-indigo-100/60 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">

          {/* Hero Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#123C78] sm:text-xs">
                AITAM Digital Campus Initiative
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-[1.13] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
              Smart Hostel.
              <br />

              <span className="text-[#123C78]">
                Secure Outpass.
              </span>

              <br />

              Simple Management.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
              A smarter way to manage hostel outpass requests.
              Experience digital applications, parent OTP
              verification, QR-based gate operations and
              transparent request tracking in one platform.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                to="/login"
                className="group flex items-center justify-center gap-3 rounded-xl bg-[#123C78] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D2F60]"
              >
                Access Portal
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/how-it-works"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition-all hover:border-[#123C78] hover:text-[#123C78]"
              >
                Explore Workflow
                <ArrowUpRight size={16} />
              </Link>

            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <ShieldCheck size={16} className="text-emerald-600" />
                Secure Access
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <QrCode size={16} className="text-[#123C78]" />
                QR Verification
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <LockKeyhole size={16} className="text-[#123C78]" />
                Role Based
              </div>
            </div>
          </div>

          {/* Hero Dashboard Illustration */}
          <div className="relative mx-auto w-full max-w-[560px]">

            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-200/40 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-950/10 sm:p-6">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Hostel Management
                  </p>

                  <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                    Outpass Overview
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                  <Building2 size={21} />
                </div>
              </div>

              {/* Stats */}
              <div className="mt-5 grid grid-cols-2 gap-3">

                <div className="rounded-2xl bg-blue-50 p-4">
                  <div className="flex items-center justify-between">
                    <ClipboardCheck size={20} className="text-blue-700" />
                    <span className="text-[9px] font-bold text-blue-600">
                      DEMO
                    </span>
                  </div>

                  <p className="mt-4 text-2xl font-black text-slate-900">
                    128
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Outpass Requests
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-4">
                  <CheckCircle2 size={20} className="text-emerald-700" />

                  <p className="mt-4 text-2xl font-black text-slate-900">
                    86
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Approved
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-50 p-4">
                  <Clock3 size={20} className="text-amber-700" />

                  <p className="mt-4 text-2xl font-black text-slate-900">
                    24
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Pending
                  </p>
                </div>

                <div className="rounded-2xl bg-violet-50 p-4">
                  <QrCode size={20} className="text-violet-700" />

                  <p className="mt-4 text-2xl font-black text-slate-900">
                    18
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Active QR Codes
                  </p>
                </div>

              </div>

              {/* Recent Activity */}
              <div className="mt-5 rounded-2xl border border-slate-100 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800">
                    Recent Activity
                  </h4>

                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-700">
                    DEMO DATA
                  </span>
                </div>

                {[
                  {
                    name: "Outpass Request",
                    detail: "Student request submitted",
                    icon: FileCheck2,
                  },
                  {
                    name: "Parent Verification",
                    detail: "OTP verification completed",
                    icon: ShieldCheck,
                  },
                  {
                    name: "Gate Check-out",
                    detail: "QR code successfully scanned",
                    icon: ScanLine,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 border-b border-slate-50 py-3 last:border-0 last:pb-0"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-[#123C78]">
                        <Icon size={17} />
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {item.name}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                          {item.detail}
                        </p>
                      </div>

                      <CircleCheckBig
                        size={16}
                        className="ml-auto text-emerald-500"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Bottom Status */}
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#123C78] p-3 text-white">
                <ShieldCheck size={17} />

                <p className="text-[10px] font-semibold">
                  A centralized and transparent hostel outpass workflow
                </p>
              </div>

            </div>

            {/* Floating QR Card */}
            <div className="absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <QrCode size={24} />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900">
                  QR Verified
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  Gate access workflow
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              About The Platform
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              A Better Way to Manage
              <span className="text-[#123C78]">
                {" "}Hostel Outpasses
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              The Hostel Outpass Management System is designed to
              organize the complete outpass process digitally.
              It brings students, parents, hostel administrators,
              caretakers and main gate security together through
              a structured workflow.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-500">
              From request submission to final gate check-in,
              each stage can be tracked with clear status updates
              and role-based access.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#123C78] transition hover:gap-3"
            >
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#123C78] p-6 text-white">
              <ShieldCheck size={28} />

              <h3 className="mt-6 text-lg font-bold">
                Secure
              </h3>

              <p className="mt-2 text-xs leading-6 text-blue-100">
                Structured verification and controlled access.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-blue-50 p-6 text-[#123C78]">
              <Zap size={28} />

              <h3 className="mt-6 text-lg font-bold">
                Efficient
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                Simplified digital request processing.
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-6 text-emerald-800">
              <Fingerprint size={28} />

              <h3 className="mt-6 text-lg font-bold">
                Transparent
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                Trackable approval and gate records.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-amber-50 p-6 text-amber-800">
              <CalendarCheck size={28} />

              <h3 className="mt-6 text-lg font-bold">
                Organized
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                Centralized outpass history and monitoring.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Platform Features"
            title="Everything in One Smart Platform"
            description="A connected system designed to simplify hostel outpass operations and improve transparency at every stage."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#123C78] transition hover:border-[#123C78] hover:bg-blue-50"
            >
              Explore All Features
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Simple Workflow"
            title="From Request to Safe Return"
            description="A structured digital process connecting students, parents, authorized staff and campus security."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((item, index) => (
              <WorkflowCard
                key={item.number}
                item={item}
                index={index}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0D2F60]"
            >
              View Complete Workflow
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      {/* USER ROLES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Role Based Access"
            title="One Platform. Different Responsibilities."
            description="Each authorized user gets access to the tools and information required for their responsibilities."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <RoleCard key={role.title} role={role} />
            ))}
          </div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              Why This Platform
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Bringing Hostel Operations
              <span className="text-[#123C78]">
                {" "}Together
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              A centralized approach to managing outpass
              requests, verification, approvals and gate
              transactions through dedicated user roles.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />

                  <span className="text-sm font-medium text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#123C78] p-8 text-white shadow-xl sm:p-10">

            <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full border-[35px] border-white/5" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Shield size={28} />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold">
                A Structured Digital Experience
              </h3>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Keep every stage of the outpass journey organized,
                from student application to final return verification.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Student request tracking",
                  "Authorized approval workflow",
                  "QR-based gate operations",
                  "Outpass and transaction history",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-emerald-300"
                    />

                    <span className="text-sm font-medium text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/login"
                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Enter the Portal
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F5F7FB] px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#123C78] px-6 py-14 text-center shadow-xl sm:px-12">

          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-100">
              <GraduationCap size={29} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              AITAM Hostel Outpass Portal
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Experience a Smarter Hostel Outpass Process
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
              Access the portal to explore your role-based
              hostel outpass management workspace.
            </p>

            <Link
              to="/login"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#123C78] transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Login to Portal
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
