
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
  History,
  LockKeyhole,
  Bell,
} from "lucide-react";

/* =========================================
   DATA
========================================= */

const steps = [
  {
    number: "01",
    label: "STEP ONE",
    title: "Student Submits Request",
    description:
      "The student logs into the portal and submits an outpass request by selecting the required request type and entering the necessary details.",
    icon: ClipboardList,
    points: [
      "Login using institutional credentials",
      "Choose Hourly Outpass or House Visit",
      "Enter destination and required details",
      "Submit the request for verification",
    ],
    status: "Request Submitted",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "02",
    label: "STEP TWO",
    title: "Parent OTP Verification",
    description:
      "Parent consent is verified through an OTP-based process before the request moves to the authorized approval stage.",
    icon: Smartphone,
    points: [
      "Parent receives an OTP",
      "OTP is entered for verification",
      "Verification result is recorded",
      "Request proceeds after successful verification",
    ],
    status: "Parent Verified",
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "03",
    label: "STEP THREE",
    title: "Caretaker / Admin Approval",
    description:
      "The assigned caretaker or authorized hostel administrator reviews the request and approves or rejects it according to their permissions.",
    icon: ShieldCheck,
    points: [
      "Review student and request details",
      "Check parent verification status",
      "Approve or reject the request",
      "Record the approval decision",
    ],
    status: "Request Reviewed",
    color: "bg-violet-50 text-violet-600",
  },
  {
    number: "04",
    label: "STEP FOUR",
    title: "QR Code Generation",
    description:
      "After approval, the system generates a QR code linked to the approved outpass request for gate verification.",
    icon: QrCode,
    points: [
      "QR code generated after approval",
      "Student accesses the approved QR",
      "QR is presented at the main gate",
      "Security staff verifies the request",
    ],
    status: "QR Available",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    number: "05",
    label: "STEP FIVE",
    title: "Gate Check-Out & Check-In",
    description:
      "Main gate security scans the QR code and records the student's departure and return transactions.",
    icon: ScanLine,
    points: [
      "Scan the approved QR code",
      "Record student check-out time",
      "Scan again when the student returns",
      "Record check-in and transaction details",
    ],
    status: "Gate Transaction Recorded",
    color: "bg-indigo-50 text-indigo-600",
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
    color: "bg-indigo-50 text-indigo-600",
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
    color: "bg-amber-50 text-amber-600",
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
    description:
      "Request is awaiting the required verification or review.",
    icon: Clock3,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Approved",
    description:
      "Authorized staff has approved the request.",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Rejected",
    description:
      "Request has been rejected by an authorized reviewer.",
    icon: FileCheck2,
    color: "bg-rose-50 text-rose-600",
  },
  {
    title: "Completed",
    description:
      "The student's return transaction has been recorded.",
    icon: History,
    color: "bg-indigo-50 text-indigo-600",
  },
];

/* =========================================
   ANIMATIONS
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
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
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
}) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#716BD2]">
        {eyebrow}
      </p>

      <h2
        className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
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
   HERO WORKFLOW PREVIEW
========================================= */

function WorkflowPreview() {
  const previewItems = [
    {
      icon: ClipboardList,
      title: "Digital Application",
      description: "Submit outpass requests online.",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      icon: ShieldCheck,
      title: "Parent Verification",
      description: "Complete secure OTP verification.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: CheckCircle2,
      title: "Staff Approval",
      description: "Get approval from authorized staff.",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: QrCode,
      title: "QR Gate Access",
      description: "Verify student movement at the gate.",
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[470px]">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#7772D8]/20 blur-3xl" />

      <div className="relative rounded-2xl border border-white/50 bg-[#F9FAFF] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.22)] sm:p-7">
        

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-600">
            Application workflow
          </p>

          <span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold text-[#716BD2]">
            4 Simple Steps
          </span>
        </div>

        <div className="relative mt-6 space-y-3">
          <div className="absolute bottom-10 left-[23px] top-10 w-px bg-slate-200" />

          {previewItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.35 + index * 0.12,
                }}
                whileHover={{ x: 4 }}
                className="relative flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-[#AAA5FF] hover:shadow-md"
              >
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-[#252653]">
                    {item.title}
                  </h4>

                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>

                <span className="self-start pt-1 text-[11px] font-bold text-slate-300">
                  0{index + 1}
                </span>
              </motion.div>
            );
          })}
        </div>

       
      </div>
    </div>
  );
}

/* =========================================
   MAIN PAGE
========================================= */

export default function HowItWorks() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* =====================================
          HERO
      ====================================== */}

      <section className="relative isolate overflow-hidden bg-[#252653] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_30%,rgba(115,109,210,0.20),transparent_45%),radial-gradient(ellipse_at_85%_70%,rgba(120,112,210,0.14),transparent_45%)]" />

        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="pointer-events-none absolute -right-28 -top-28 -z-10 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-[280px] w-[280px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-24 sm:px-8 sm:pb-28 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-[570px]"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#AAA5FF]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C4C0FF]">
                Understand the Process
              </p>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[50px]">
              A Simple Process.
              <span className="mt-2 block text-[#D97706] sm:text-5xl lg:text-[56px]">
                A Secure Journey.
              </span>
            </h1>

            <p className="mt-6 max-w-[510px] text-sm leading-8 text-indigo-100/75 sm:text-base">
              Understand how the Hostel Outpass Management System
              connects students, parents, hostel staff and gate
              security through a structured digital workflow.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-3 rounded-md bg-white px-7 py-4 text-sm font-bold text-[#252653] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5E3FF] hover:shadow-xl"
              >
                Access Portal
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition hover:border-[#AAA5FF] hover:bg-white/10"
              >
                Explore Features
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
              {[
                ["01", "Application"],
                ["02", "Verification"],
                ["03", "Approval"],
                ["04", "QR Access"],
              ].map(([number, title]) => (
                <div key={number} className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#AAA5FF]">
                    {number}
                  </span>
                  <span className="text-xs font-medium text-white/70">
                    {title}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <WorkflowPreview />
          </motion.div>
        </div>

        {/* Bottom curve */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full leading-[0]">
          <svg
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            className="block h-[70px] w-full sm:h-[95px]"
          >
            <path
              d="M0 75 C250 120 450 130 720 120 C1000 110 1240 85 1440 55 L1440 130 L0 130 Z"
              fill="#AAA5FF"
            />
            <path
              d="M0 94 C250 125 450 132 720 128 C1000 122 1240 100 1440 77 L1440 130 L0 130 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* =====================================
          COMPLETE PROCESS
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="The Complete Process"
              title="Five stages. One connected workflow."
              description="Every request moves through defined stages so that students and authorized staff can follow the process clearly."
              centered
            />
          </Reveal>

          <div className="relative">
            <div className="absolute bottom-12 left-[27px] top-12 hidden w-px bg-[#DCDCF0] md:block" />

            <div className="space-y-5">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <Reveal key={step.number} delay={index * 0.06}>
                    <motion.article
                      whileHover={{ y: -3 }}
                      className="relative grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#AAA5FF] hover:shadow-[0_15px_40px_rgba(37,38,83,0.08)] sm:p-8 md:grid-cols-[58px_1fr_210px]"
                    >
                      <div className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl ${step.color}`}>
                        <Icon size={23} />
                      </div>

                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-3">
                          <span className="text-[10px] font-bold tracking-[0.18em] text-[#716BD2]">
                            {step.label}
                          </span>
                          <span className="h-px w-8 bg-[#AAA5FF]" />
                        </div>

                        <h3 className="text-xl font-bold text-[#252653] sm:text-2xl">
                          {step.title}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                          {step.description}
                        </p>

                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                          {step.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs leading-6 text-slate-600"
                            >
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#716BD2]"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center md:justify-end">
                        <div className="w-full rounded-xl border border-slate-100 bg-[#F7F7FC] px-4 py-4 md:max-w-[210px]">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            Stage
                          </p>

                          <p className="mt-2 text-sm font-bold text-[#252653]">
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

      {/* =====================================
          REQUEST TYPES
      ====================================== */}

      <section className="bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Request Categories"
              title="Choose the right type of outpass."
              description="Students can select the request category that matches their intended visit."
              centered
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {requestTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.1}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#AAA5FF] hover:shadow-lg sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                        <Icon size={24} />
                      </div>

                      <span className="text-xs font-bold tracking-widest text-slate-300">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-2xl font-bold text-[#252653]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                      {item.details.map((detail) => (
                        <div
                          key={detail}
                          className="flex items-start gap-3 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-[#716BD2]"
                          />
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

      {/* =====================================
          ROLE RESPONSIBILITIES
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="People Involved"
              title="Every role has a responsibility."
              description="The workflow is shared between students and authorized institutional staff."
              centered
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {responsibilities.map((role, index) => {
              const Icon = role.icon;

              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-xl border border-slate-200 border-t-2 border-t-[#AAA5FF] bg-white p-6 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEEFF] text-[#716BD2]">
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
          REQUEST STATUS
      ====================================== */}

      <section className="bg-[#252653] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Request Tracking"
              title="Understand every request status."
              description="The student and authorized users can follow the request through its recorded status."
              light
              centered
            />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statusItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-all duration-300 hover:border-[#AAA5FF]/70 hover:bg-white/[0.10]"
                  >
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-indigo-100/65">
                      {item.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          SECURITY AND RECORDS
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Gate Verification"
              title="A QR-based approach to gate transactions."
              description="After approval, the generated QR code is used by gate security to verify the outpass and record student movement."
            />

            <div className="space-y-5">
              {[
                {
                  icon: LockKeyhole,
                  title: "QR Verification",
                  description:
                    "Security staff verifies the approved request using its QR code.",
                },
                {
                  icon: History,
                  title: "Transaction Records",
                  description:
                    "Check-out and check-in activities are recorded for later review.",
                },
                {
                  icon: Bell,
                  title: "Return Monitoring",
                  description:
                    "Authorized staff can review late-return information.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEEFF] text-[#716BD2]">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#252653]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-slate-200 bg-[#F7F7FC] p-7 sm:p-10">
              <div className="mx-auto flex max-w-[300px] flex-col items-center rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#252653] text-white">
                  <QrCode size={25} />
                </div>

                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#716BD2]">
                  Approved Outpass
                </p>

                <h3 className="mt-2 text-lg font-bold text-[#252653]">
                  QR Verification
                </h3>

                <div className="my-6 flex h-36 w-36 items-center justify-center rounded-xl border border-slate-200 bg-[#F7F7FC] text-[#252653]">
                  <QrCode size={112} strokeWidth={1.2} />
                </div>

                <div className="flex w-full items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-400">
                    Status
                  </span>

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

      {/* =====================================
          CTA
      ====================================== */}

         </main>
  );
}
