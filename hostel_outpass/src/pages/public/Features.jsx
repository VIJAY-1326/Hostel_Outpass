
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Smartphone,
  ShieldCheck,
  QrCode,
  ScanLine,
  History,
  Users,
  Building2,
  GraduationCap,
  Bell,
  Clock3,
  FileCheck2,
  LockKeyhole,
  ChartNoAxesCombined,
  CheckCircle2,
  UserCheck,
  CalendarDays,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Online Outpass Application",
    description:
      "Students can submit outpass applications digitally by selecting the request type, providing necessary details and submitting for verification.",
    points: ["Hourly outpass requests", "House visit requests", "Request status tracking"],
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Parent OTP Verification",
    description:
      "A parent verification step helps confirm consent before an outpass request proceeds through the approval workflow.",
    points: ["OTP-based verification", "Verification status", "Recorded verification activity"],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Role-Based Approval",
    description:
      "Designated caretakers and hostel administrators can review requests and take action according to their assigned permissions.",
    points: ["Request review", "Approve or reject", "Approval history"],
  },
  {
    number: "04",
    icon: QrCode,
    title: "QR Code Generation",
    description:
      "A QR code is generated for an approved outpass, allowing gate security to verify the student's authorized request.",
    points: ["QR after approval", "Request-linked verification", "QR status records"],
  },
  {
    number: "05",
    icon: ScanLine,
    title: "Gate Check-In & Check-Out",
    description:
      "Security staff can scan approved QR codes and record student departure and return transactions.",
    points: ["QR scanning", "Check-out recording", "Check-in recording"],
  },
  {
    number: "06",
    icon: History,
    title: "Outpass History",
    description:
      "Authorized users can review past requests and related activities through organized history records.",
    points: ["Student request history", "Approval records", "Gate transaction history"],
  },
  {
    number: "07",
    icon: Users,
    title: "Student Management",
    description:
      "Hostel administrators can access relevant student information within their assigned hostel responsibilities.",
    points: ["Student information", "Hostel assignment", "Room details"],
  },
  {
    number: "08",
    icon: Bell,
    title: "Notifications",
    description:
      "Users can view relevant updates about requests, verification and other system activities.",
    points: ["Request updates", "Approval notifications", "Status information"],
  },
  {
    number: "09",
    icon: ChartNoAxesCombined,
    title: "Reports & Monitoring",
    description:
      "Authorized administrators can review hostel activity, gate transactions and late-return information.",
    points: ["Transaction reports", "Late-return monitoring", "Activity overview"],
  },
];

const workflow = [
  {
    number: "01",
    title: "Apply",
    text: "Student submits an outpass request with the required details.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Verify",
    text: "Parent consent is verified through the OTP process.",
    icon: Smartphone,
  },
  {
    number: "03",
    title: "Approve",
    text: "Authorized hostel staff reviews and processes the request.",
    icon: UserCheck,
  },
  {
    number: "04",
    title: "Generate QR",
    text: "An approved request receives its QR code.",
    icon: QrCode,
  },
  {
    number: "05",
    title: "Record",
    text: "Gate security records check-out and check-in.",
    icon: ScanLine,
  },
];

const userFeatures = [
  {
    icon: GraduationCap,
    title: "Student Portal",
    description:
      "Apply for outpasses, view request status, access approved QR codes and check personal history.",
    items: ["Dashboard", "Apply for outpass", "My outpasses", "My QR and history"],
  },
  {
    icon: Users,
    title: "Caretaker Portal",
    description:
      "Review assigned student requests and process them within the permissions provided.",
    items: ["Assigned requests", "OTP verification", "Approval history", "Late-return monitoring"],
  },
  {
    icon: Building2,
    title: "Hostel Admin Portal",
    description:
      "Manage hostel-level outpass operations, student information and authorized staff activities.",
    items: ["Hostel requests", "Student management", "Caretaker management", "Reports and analytics"],
  },
  {
    icon: ScanLine,
    title: "Gate Security Portal",
    description:
      "Verify approved QR codes and maintain student check-in and check-out records.",
    items: ["QR scanner", "Check-out records", "Check-in records", "Transaction history"],
  },
];

const highlights = [
  {
    icon: LockKeyhole,
    title: "Controlled Access",
    description: "Role-based access helps keep user responsibilities separate.",
  },
  {
    icon: FileCheck2,
    title: "Structured Records",
    description: "Request, approval and gate activities can be recorded systematically.",
  },
  {
    icon: Clock3,
    title: "Return Monitoring",
    description: "Late-return information can be reviewed by authorized staff.",
  },
  {
    icon: CalendarDays,
    title: "Request Types",
    description: "Supports hourly outpass and house visit request categories.",
  },
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false, light = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38B4D]">
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#142A46]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-sm leading-8 sm:text-base ${light ? "text-blue-100/70" : "text-slate-500"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default function Features() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <section className="relative bg-[#0B1D33]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#091A30] via-[#0B1D33] to-[#16395F]" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20">
          <div className="absolute right-[-100px] top-[-140px] h-[450px] w-[450px] rounded-full border border-white/30" />
          <div className="absolute right-[-20px] top-[-60px] h-[300px] w-[300px] rounded-full border border-white/20" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C98F]">
                Platform Features
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[60px]">
              Everything You Need
              <span className="block text-[#E3C98F]">In One Platform.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-blue-100/75 sm:text-base">
              Explore the features designed to organize student
              outpass applications, parent verification, staff
              approvals and hostel gate transactions.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-3 rounded-md bg-[#D6B878] px-7 py-4 text-sm font-bold text-[#142A46] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8D19E]"
              >
                Access Portal
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                How It Works
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden lg:block"
          >
            <div className="ml-auto max-w-[430px] rounded-xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E3C98F]">
                    Platform Overview
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    Outpass Management
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D6B878]/15 text-[#E3C98F]">
                  <ShieldCheck size={25} />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  ["Application", ClipboardList],
                  ["Parent Verification", Smartphone],
                  ["Staff Approval", UserCheck],
                  ["QR Verification", QrCode],
                  ["Gate Transactions", ScanLine],
                ].map(([label, Icon], index) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#E3C98F]">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm font-medium text-white/85">{label}</p>
                    <div className="ml-auto h-px flex-1 bg-white/10" />
                    <span className="text-xs text-white/35">0{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURE OVERVIEW */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Core Capabilities"
            title="Features built around the complete outpass process"
            description="Each feature supports a specific stage of the hostel outpass workflow, from student application to gate transaction records."
          />

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal key={feature.number} delay={index * 0.045}>
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.28 }}
                    className="group flex h-full flex-col border-b border-slate-200 pb-7 transition-colors duration-300 hover:border-[#B38B4D]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78] transition-all duration-300 group-hover:bg-[#123C78] group-hover:text-white">
                        <Icon size={23} />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[#142A46]">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {feature.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#315B91]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-[#102743] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Workflow Integration"
            title="From application to gate verification"
            description="A structured sequence connects every important stage of the outpass process."
            light
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number} delay={index * 0.07}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full border-t border-white/20 pt-6 transition-colors duration-300 hover:border-[#D6B878]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={24} className="text-[#D6B878]" />
                      <span className="text-sm font-bold tracking-widest text-white/35">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-bold text-white">{step.title}</h3>
                    <p className="mt-3 text-xs leading-7 text-blue-100/65">{step.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROLE BASED FEATURES */}
      <section className="bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Role-Based Portals"
            title="The right tools for every responsibility"
            description="Each user role has a dedicated workspace with features aligned to its responsibilities."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {userFeatures.map((role, index) => {
              const Icon = role.icon;

              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#B38B4D] hover:shadow-lg sm:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                          <Icon size={23} />
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-[#142A46]">
                          {role.title}
                        </h3>
                      </div>
                      <ArrowUpRight size={20} className="text-slate-300" />
                    </div>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {role.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {role.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={15} className="shrink-0 text-[#315B91]" />
                          {item}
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

      {/* ADDITIONAL CAPABILITIES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Additional Capabilities"
            title="More than just an application form"
            description="Supporting functions help maintain a consistent and reviewable hostel outpass process."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full border-t-2 border-[#D6B878] bg-white py-6 transition-all duration-300"
                  >
                    <Icon size={24} className="text-[#315B91]" />
                    <h3 className="mt-5 font-bold text-[#142A46]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A7833F]">
              Get Started
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#142A46] sm:text-3xl">
              Experience the Outpass Management Portal
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Sign in using your assigned institutional account.
            </p>
          </div>

          <Link
            to="/login"
            className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-[#123C78] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D2D5B] hover:shadow-lg"
          >
            Access Portal
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </main>
  );
}
