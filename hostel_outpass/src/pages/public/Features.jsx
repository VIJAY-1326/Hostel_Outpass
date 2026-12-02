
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
  Search,
  ChartNoAxesCombined,
  History,
  UserCheck,
  Settings,
  KeyRound,
  MapPin,
  Shield,
  Workflow,
  Database,
  CircleCheck,
  Activity,
} from "lucide-react";

const mainFeatures = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Digital Outpass Application",
    description:
      "Students can submit outpass requests digitally without depending on a manual application process.",
    points: [
      "Hourly Outpass application",
      "House Visit application",
      "Purpose and destination details",
      "Expected departure and return time",
      "Request status tracking",
    ],
    color: "blue",
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Parent OTP Verification",
    description:
      "A parent verification step helps establish consent before an authorized staff member processes the request.",
    points: [
      "OTP delivery to registered parent contact",
      "OTP verification workflow",
      "Verification status tracking",
      "Controlled verification process",
      "Verification records",
    ],
    color: "emerald",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Approval Management",
    description:
      "Caretakers and hostel administrators can process requests according to their assigned permissions.",
    points: [
      "Pending request management",
      "Authorized approval and rejection",
      "Request status updates",
      "Approval history",
      "Reason recording for rejection",
    ],
    color: "violet",
  },
  {
    icon: QrCode,
    number: "04",
    title: "QR Code Generation",
    description:
      "Approved outpasses can have unique QR codes that support verification at the main gate.",
    points: [
      "QR generation after approval",
      "Outpass-linked QR reference",
      "QR status management",
      "QR verification support",
      "QR record tracking",
    ],
    color: "amber",
  },
  {
    icon: ScanLine,
    number: "05",
    title: "Gate Management",
    description:
      "Main gate security can scan approved QR codes and record student movements.",
    points: [
      "QR code scanning",
      "Student check-out recording",
      "Student check-in recording",
      "Recent gate transactions",
      "Transaction search",
    ],
    color: "cyan",
  },
  {
    icon: Clock3,
    number: "06",
    title: "Return Time Monitoring",
    description:
      "The system can compare expected return information with actual check-in records.",
    points: [
      "Expected return time",
      "Actual check-in time",
      "Late return records",
      "Return status tracking",
      "Historical monitoring",
    ],
    color: "pink",
  },
];

const adminFeatures = [
  {
    icon: Users,
    title: "User Management",
    description:
      "Manage students, hostel administrators, caretakers and security staff.",
  },
  {
    icon: Building2,
    title: "Hostel Management",
    description:
      "Organize hostel blocks, rooms, occupancy and assigned staff.",
  },
  {
    icon: Settings,
    title: "Role & Permissions",
    description:
      "Control system access based on user roles and assigned responsibilities.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Reports & Analytics",
    description:
      "Review outpass activity, approval records and gate transaction reports.",
  },
  {
    icon: History,
    title: "Audit Logs",
    description:
      "Maintain records of important system activities and administrative actions.",
  },
  {
    icon: Database,
    title: "Centralized Records",
    description:
      "Organize request, approval, QR and transaction information in one system.",
  },
];

const securityFeatures = [
  {
    icon: LockKeyhole,
    title: "Role-Based Access",
    description:
      "Each role receives access to the functions associated with its responsibilities.",
  },
  {
    icon: Fingerprint,
    title: "Verification Workflow",
    description:
      "Parent OTP verification and authorized approval form defined process stages.",
  },
  {
    icon: QrCode,
    title: "QR-Based Verification",
    description:
      "Gate staff can verify outpass details using the associated QR code.",
  },
  {
    icon: FileCheck2,
    title: "Activity Records",
    description:
      "Maintain request status, approval history and gate transaction records.",
  },
];

const colorStyles = {
  blue: {
    icon: "bg-blue-50 text-blue-700 group-hover:bg-blue-700",
    number: "text-blue-100",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600",
    number: "text-emerald-100",
  },
  violet: {
    icon: "bg-violet-50 text-violet-700 group-hover:bg-violet-600",
    number: "text-violet-100",
  },
  amber: {
    icon: "bg-amber-50 text-amber-700 group-hover:bg-amber-500",
    number: "text-amber-100",
  },
  cyan: {
    icon: "bg-cyan-50 text-cyan-700 group-hover:bg-cyan-600",
    number: "text-cyan-100",
  },
  pink: {
    icon: "bg-pink-50 text-pink-700 group-hover:bg-pink-600",
    number: "text-pink-100",
  },
};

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

function MainFeatureCard({ feature }) {
  const Icon = feature.icon;
  const styles = colorStyles[feature.color];

  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-7">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-13 w-13 items-center justify-center rounded-xl transition-all duration-300 group-hover:text-white ${styles.icon}`}
        >
          <Icon size={24} />
        </div>

        <span className={`text-4xl font-black ${styles.number}`}>
          {feature.number}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-extrabold text-slate-900">
        {feature.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {feature.description}
      </p>

      <div className="my-5 h-px bg-slate-100" />

      <div className="space-y-3">
        {feature.points.map((point) => (
          <div
            key={point}
            className="flex items-start gap-2.5"
          >
            <CheckCircle2
              size={16}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <span className="text-xs leading-5 text-slate-600">
              {point}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminFeatureCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-lg">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
        <Icon size={21} />
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-900">
          {item.title}
        </h3>

        <p className="mt-2 text-xs leading-6 text-slate-500">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function SecurityCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-blue-100">
        <Icon size={23} />
      </div>

      <h3 className="mt-5 text-base font-bold text-white">
        {item.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-blue-100/80">
        {item.description}
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5F8FD]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2">
              <Activity size={15} className="text-[#123C78]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#123C78]">
                Platform Capabilities
              </span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Powerful Features.
              <span className="block text-[#123C78]">
                Smarter Management.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
              Discover the features that connect student
              applications, parent verification, staff
              approvals and gate operations in one
              organized hostel outpass platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#core-features"
                className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#0D2F60]"
              >
                Explore Features
                <ArrowRight size={16} />
              </a>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-[#123C78] hover:text-[#123C78]"
              >
                View Workflow
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Feature Overview Illustration */}
          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-950/10 sm:p-8">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    System Overview
                  </p>

                  <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                    Connected Modules
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                  <Workflow size={22} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  {
                    icon: GraduationCap,
                    title: "Student Application",
                    subtitle: "Submit and track requests",
                  },
                  {
                    icon: Smartphone,
                    title: "Parent Verification",
                    subtitle: "OTP verification workflow",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Staff Approval",
                    subtitle: "Authorized request processing",
                  },
                  {
                    icon: QrCode,
                    title: "QR Verification",
                    subtitle: "Generate and verify QR codes",
                  },
                  {
                    icon: ScanLine,
                    title: "Gate Transactions",
                    subtitle: "Record student entry and exit",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#123C78]">
                        <Icon size={19} />
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {item.title}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>

                      <span className="ml-auto text-xs font-black text-slate-200">
                        0{index + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3">
                <CircleCheck size={17} className="text-emerald-700" />

                <p className="text-[10px] font-bold text-emerald-800">
                  Connected Outpass Workflow
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="core-features" className="scroll-mt-28 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Core Features"
            title="Everything Needed for Outpass Management"
            description="Explore the main modules that support the complete outpass process, from application to student return."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mainFeatures.map((feature) => (
              <MainFeatureCard
                key={feature.number}
                feature={feature}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ADMIN FEATURES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Administration"
            title="Complete Administrative Control"
            description="Administrative modules help authorized users manage the institution's hostel outpass operations."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {adminFeatures.map((item) => (
              <AdminFeatureCard
                key={item.title}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY FEATURES */}
      <section className="relative overflow-hidden bg-[#0B1F3A] py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Security & Accountability"
            title="Designed with Security in Mind"
            description="A structured verification and access-control approach supports the hostel outpass workflow."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {securityFeatures.map((item) => (
              <SecurityCard
                key={item.title}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>

      {/* USER BENEFITS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="User Experience"
            title="Useful Features for Every User"
            description="The platform provides different capabilities according to each user's responsibilities."
          />

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <GraduationCap size={24} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                For Students
              </h3>

              <ul className="mt-5 space-y-3">
                {[
                  "Apply for outpass online",
                  "Track request status",
                  "View approved QR codes",
                  "Access outpass history",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-xs text-slate-600">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Building2 size={24} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                For Hostel Staff
              </h3>

              <ul className="mt-5 space-y-3">
                {[
                  "Review assigned requests",
                  "Verify parent OTP",
                  "Process authorized approvals",
                  "Monitor student movements",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-xs text-slate-600">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ScanLine size={24} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                For Security Staff
              </h3>

              <ul className="mt-5 space-y-3">
                {[
                  "Scan approved QR codes",
                  "Record student check-out",
                  "Record student check-in",
                  "Review gate transactions",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-xs text-slate-600">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F5F7FB] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#123C78] px-6 py-14 text-center sm:px-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <ShieldCheck size={28} />
          </div>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Explore the Complete Outpass Experience
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Understand how requests, verification, approvals
            and gate transactions work together.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:bg-blue-50"
            >
              See How It Works
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Access Portal
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
