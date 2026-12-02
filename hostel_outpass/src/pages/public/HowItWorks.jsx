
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
  CheckCircle2,
  GraduationCap,
  Users,
  Building2,
  Clock3,
  Home,
  FileCheck2,
  UserCheck,
  History,
  LockKeyhole,
  Bell,
} from "lucide-react";

const steps = [
  {
    number: "01",
    label: "STEP ONE",
    title: "Student Submits Request",
    description:
      "The student logs into the portal and submits an outpass request by selecting the required request type and entering the necessary details.",
    icon: ClipboardList,
    color: "bg-[#EDF2F8]",
    points: [
      "Login using institutional credentials",
      "Choose Hourly Outpass or House Visit",
      "Enter destination and required details",
      "Submit the request for verification",
    ],
    status: "Request Submitted",
  },
  {
    number: "02",
    label: "STEP TWO",
    title: "Parent OTP Verification",
    description:
      "Parent consent is verified through an OTP-based process before the request moves to the authorized approval stage.",
    icon: Smartphone,
    color: "bg-[#F7F2E9]",
    points: [
      "Parent receives an OTP",
      "OTP is entered for verification",
      "Verification result is recorded",
      "Request proceeds after successful verification",
    ],
    status: "Parent Verified",
  },
  {
    number: "03",
    label: "STEP THREE",
    title: "Caretaker / Admin Approval",
    description:
      "The assigned caretaker or authorized hostel administrator reviews the request and approves or rejects it according to their permissions.",
    icon: ShieldCheck,
    color: "bg-[#EDF2F8]",
    points: [
      "Review student and request details",
      "Check parent verification status",
      "Approve or reject the request",
      "Record the approval decision",
    ],
    status: "Request Reviewed",
  },
  {
    number: "04",
    label: "STEP FOUR",
    title: "QR Code Generation",
    description:
      "After approval, the system generates a QR code linked to the approved outpass request for gate verification.",
    icon: QrCode,
    color: "bg-[#F7F2E9]",
    points: [
      "QR code generated after approval",
      "Student accesses the approved QR",
      "QR is presented at the main gate",
      "Security staff verifies the request",
    ],
    status: "QR Available",
  },
  {
    number: "05",
    label: "STEP FIVE",
    title: "Gate Check-Out & Check-In",
    description:
      "Main gate security scans the QR code and records the student's departure and return transactions.",
    icon: ScanLine,
    color: "bg-[#EDF2F8]",
    points: [
      "Scan the approved QR code",
      "Record student check-out time",
      "Scan again when the student returns",
      "Record check-in and transaction details",
    ],
    status: "Gate Transaction Recorded",
  },
];

const requestTypes = [
  {
    icon: Clock3,
    number: "01",
    title: "Hourly Outpass",
    description:
      "For students who need permission to leave the campus for a limited period and return within the permitted time.",
    details: [
      "Select hourly outpass",
      "Provide destination and purpose",
      "Enter expected departure and return details",
    ],
  },
  {
    icon: Home,
    number: "02",
    title: "House Visit",
    description:
      "For students requesting permission to visit their home, subject to the required verification and approval process.",
    details: [
      "Select house visit",
      "Provide visit and travel details",
      "Submit for parent verification and approval",
    ],
  },
];

const responsibilities = [
  {
    icon: GraduationCap,
    title: "Student",
    description:
      "Submits outpass requests, completes the required details, tracks status and presents the approved QR code.",
  },
  {
    icon: Users,
    title: "Caretaker",
    description:
      "Reviews assigned student requests and processes them within the permissions provided.",
  },
  {
    icon: Building2,
    title: "Hostel Admin",
    description:
      "Manages hostel-level requests, verifies applicable requirements and takes authorized approval decisions.",
  },
  {
    icon: ScanLine,
    title: "Gate Security",
    description:
      "Scans approved QR codes and records student check-out and check-in transactions.",
  },
];

const statusItems = [
  {
    title: "Pending",
    description: "Request is awaiting the required verification or review.",
    icon: Clock3,
  },
  {
    title: "Approved",
    description: "Authorized staff has approved the request.",
    icon: CheckCircle2,
  },
  {
    title: "Rejected",
    description: "Request has been rejected by an authorized reviewer.",
    icon: FileCheck2,
  },
  {
    title: "Completed",
    description: "The student's return transaction has been recorded.",
    icon: History,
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

export default function HowItWorks() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <section className="relative bg-[#0B1D33]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#091A30] via-[#0B1D33] to-[#16395F]" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20">
          <div className="absolute right-[-100px] top-[-140px] h-[450px] w-[450px] rounded-full border border-white/30" />
          <div className="absolute right-[-20px] top-[-60px] h-[300px] w-[300px] rounded-full border border-white/20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C98F]">
                How It Works
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[60px]">
              A Simple Process.
              <span className="block text-[#E3C98F]">A Secure Journey.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-blue-100/75 sm:text-base">
              Understand how the Hostel Outpass Management System
              connects students, parents, hostel staff and gate
              security through a structured digital workflow.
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
                to="/features"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Features
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* HERO PROCESS SUMMARY */}
          <div className="mt-16 grid grid-cols-2 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3 lg:grid-cols-5">
            {[
              ["01", "Application"],
              ["02", "Verification"],
              ["03", "Approval"],
              ["04", "QR Code"],
              ["05", "Gate Entry"],
            ].map(([number, title]) => (
              <div key={number} className="flex items-center gap-3 py-2">
                <span className="text-sm font-bold text-[#E3C98F]">{number}</span>
                <span className="text-xs font-medium text-white/75">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS INTRO */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="The Complete Process"
            title="Five stages. One connected workflow."
            description="Every request moves through defined stages so that students and authorized staff can follow the process clearly."
          />

          <div className="relative">
            <div className="absolute bottom-12 left-[27px] top-12 hidden w-px bg-slate-200 md:block" />

            <div className="space-y-6">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <Reveal key={step.number} delay={index * 0.06}>
                    <motion.article
                      whileHover={{ y: -3 }}
                      className="relative grid gap-6 rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#B38B4D] hover:shadow-lg sm:p-8 md:grid-cols-[58px_1fr_230px]"
                    >
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123C78] text-white">
                        <Icon size={23} />
                      </div>

                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-3">
                          <span className="text-[10px] font-bold tracking-[0.18em] text-[#B38B4D]">
                            {step.label}
                          </span>
                          <span className="h-px w-8 bg-[#D6B878]" />
                        </div>

                        <h3 className="text-xl font-bold text-[#142A46] sm:text-2xl">
                          {step.title}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                          {step.description}
                        </p>

                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                          {step.points.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-xs leading-6 text-slate-600">
                              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#315B91]" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center md:justify-end">
                        <div className="w-full rounded-md bg-[#F6F7F9] px-4 py-4 md:max-w-[210px]">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            Stage
                          </p>
                          <p className="mt-2 text-sm font-bold text-[#142A46]">
                            {step.status}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* REQUEST TYPES */}
      <section className="border-y border-slate-200 bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Request Categories"
            title="Choose the right type of outpass"
            description="Students can select the request category that matches their intended visit."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {requestTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.1}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#B38B4D] hover:shadow-lg sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                        <Icon size={24} />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-2xl font-bold text-[#142A46]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                      {item.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-3 text-sm text-slate-600">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#315B91]" />
                          {detail}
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

      {/* ROLE RESPONSIBILITIES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="People Involved"
            title="Every role has a responsibility"
            description="The workflow is shared between students and authorized institutional staff."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {responsibilities.map((role, index) => {
              const Icon = role.icon;

              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full border-t-2 border-[#D6B878] bg-white py-6 transition-all duration-300"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 font-bold text-[#142A46]">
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

      {/* REQUEST STATUS */}
      <section className="bg-[#102743] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Request Tracking"
            title="Understand every request status"
            description="The student and authorized users can follow the request through its recorded status."
            light
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statusItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-white/15 bg-white/[0.05] p-6 transition-all duration-300 hover:border-[#D6B878]/70 hover:bg-white/[0.08]"
                  >
                    <Icon size={24} className="text-[#E3C98F]" />
                    <h3 className="mt-5 font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-blue-100/65">
                      {item.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECURITY AND RECORDS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Gate Verification"
              title="A QR-based approach to gate transactions"
              description="After approval, the generated QR code is used by gate security to verify the outpass and record student movement."
            />

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                  <LockKeyhole size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#142A46]">QR Verification</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Security staff verifies the approved request using its QR code.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                  <History size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#142A46]">Transaction Records</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Check-out and check-in activities are recorded for later review.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                  <Bell size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#142A46]">Return Monitoring</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Authorized staff can review late-return information.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-lg border border-slate-200 bg-[#F6F7F9] p-7 sm:p-10">
              <div className="mx-auto flex max-w-[300px] flex-col items-center rounded-lg border border-slate-200 bg-white p-7 text-center shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#123C78] text-white">
                  <QrCode size={25} />
                </div>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B38B4D]">
                  Approved Outpass
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#142A46]">
                  QR Verification
                </h3>

                <div className="my-6 flex h-36 w-36 items-center justify-center rounded-md border border-slate-200 bg-[#F8FAFC] text-[#123C78]">
                  <QrCode size={112} strokeWidth={1.2} />
                </div>

                <div className="flex w-full items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-400">Status</span>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 size={14} />
                    Approved
                  </span>
                </div>
                <p className="mt-4 text-[10px] leading-5 text-slate-400">
                  Illustrative QR verification design. Actual QR codes will be generated by the application.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A7833F]">
              Ready to Explore?
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#142A46] sm:text-3xl">
              Access the Hostel Outpass Portal
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Sign in using your assigned institutional account.
            </p>
          </div>

          <Link
            to="/login"
            className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-[#123C78] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D2D5B] hover:shadow-lg"
          >
            Login to Portal
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </main>
  );
}
