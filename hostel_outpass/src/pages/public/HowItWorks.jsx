
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  UserRound,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  ScanLine,
  LogOut,
  LogIn,
  Clock3,
  BellRing,
  FileCheck2,
  Users,
  Building2,
  GraduationCap,
  Shield,
  CircleCheck,
  CircleX,
  RefreshCw,
  History,
  LockKeyhole,
  CalendarClock,
  MapPin,
  Workflow,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Student Submits Request",
    role: "Student",
    description:
      "The student logs into the portal and selects the required outpass type.",
    details: [
      "Choose Hourly Outpass or House Visit",
      "Enter destination and purpose",
      "Select departure and expected return time",
      "Submit the request for processing",
    ],
    color: "blue",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Parent OTP Verification",
    role: "Parent / Verification Process",
    description:
      "An OTP is sent to the registered parent contact for consent verification.",
    details: [
      "OTP is sent to the registered parent mobile number",
      "Parent shares the OTP through the verification process",
      "Authorized staff verifies the OTP",
      "Verification status is recorded",
    ],
    color: "emerald",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Caretaker / Admin Review",
    role: "Caretaker / Hostel Admin",
    description:
      "The assigned authorized staff member reviews the request and its verification status.",
    details: [
      "Review student and request details",
      "Check parent OTP verification",
      "Review request eligibility",
      "Approve or reject according to permissions",
    ],
    color: "violet",
  },
  {
    number: "04",
    icon: QrCode,
    title: "QR Code Generation",
    role: "System",
    description:
      "After successful approval, the system generates a QR code linked to the approved outpass.",
    details: [
      "Generate a unique QR reference",
      "Associate QR with the approved request",
      "Make QR available to the student",
      "Maintain QR status and records",
    ],
    color: "amber",
  },
  {
    number: "05",
    icon: LogOut,
    title: "Student Check-Out",
    role: "Main Gate Security",
    description:
      "At the main gate, security scans the student's approved QR code and records departure.",
    details: [
      "Scan the outpass QR code",
      "Verify the outpass information",
      "Record student check-out time",
      "Update the gate transaction",
    ],
    color: "cyan",
  },
  {
    number: "06",
    icon: LogIn,
    title: "Student Check-In",
    role: "Main Gate Security",
    description:
      "When the student returns, security scans the QR code again and records the arrival.",
    details: [
      "Scan the QR code during return",
      "Verify the associated outpass",
      "Record actual check-in time",
      "Update return and transaction status",
    ],
    color: "pink",
  },
  {
    number: "07",
    icon: History,
    title: "Outpass Completion",
    role: "System / Authorized Staff",
    description:
      "The completed transaction becomes part of the student's outpass history.",
    details: [
      "Update outpass completion status",
      "Maintain departure and return records",
      "Identify late returns where applicable",
      "Make history available to authorized users",
    ],
    color: "blue",
  },
];

const colorStyles = {
  blue: {
    icon: "bg-blue-50 text-blue-700",
    badge: "bg-blue-50 text-blue-700",
    line: "bg-blue-200",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700",
    badge: "bg-emerald-50 text-emerald-700",
    line: "bg-emerald-200",
  },
  violet: {
    icon: "bg-violet-50 text-violet-700",
    badge: "bg-violet-50 text-violet-700",
    line: "bg-violet-200",
  },
  amber: {
    icon: "bg-amber-50 text-amber-700",
    badge: "bg-amber-50 text-amber-700",
    line: "bg-amber-200",
  },
  cyan: {
    icon: "bg-cyan-50 text-cyan-700",
    badge: "bg-cyan-50 text-cyan-700",
    line: "bg-cyan-200",
  },
  pink: {
    icon: "bg-pink-50 text-pink-700",
    badge: "bg-pink-50 text-pink-700",
    line: "bg-pink-200",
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

function ProcessStep({ step, index, isLast }) {
  const Icon = step.icon;
  const styles = colorStyles[step.color];

  return (
    <div className="relative grid gap-5 md:grid-cols-[90px_1fr] md:gap-8">

      {/* Timeline Marker */}
      <div className="relative flex flex-col items-center">
        <div
          className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl ${styles.icon}`}
        >
          <Icon size={27} />
        </div>

        {!isLast && (
          <div className="absolute bottom-[-24px] top-16 w-0.5 bg-slate-200 md:bottom-[-32px]" />
        )}
      </div>

      {/* Step Content */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-xl sm:p-8">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider ${styles.badge}`}>
            {step.role}
          </span>

          <span className="text-3xl font-black text-slate-100">
            {step.number}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
          {step.title}
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
          {step.description}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {step.details.map((detail) => (
            <div
              key={detail}
              className="flex items-start gap-2.5"
            >
              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <span className="text-xs leading-6 text-slate-600">
                {detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniProcessCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
        <Icon size={21} />
      </div>

      <h3 className="mt-4 text-sm font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F5F8FD]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2">
              <Workflow size={15} className="text-[#123C78]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#123C78]">
                Complete System Workflow
              </span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              How Does It
              <span className="block text-[#123C78]">
                Work?
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
              Follow the complete journey of a hostel
              outpass request, starting from student
              application and ending with successful
              return verification.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#workflow"
                className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#0D2F60]"
              >
                Explore Process
                <ArrowRight size={16} />
              </a>

              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-[#123C78] hover:text-[#123C78]"
              >
                Explore Features
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* HERO WORKFLOW VISUAL */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-950/10 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Outpass Journey
                </p>

                <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                  Process Overview
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <Workflow size={22} />
              </div>
            </div>

            <div className="mt-6 space-y-0">
              {[
                { icon: ClipboardList, title: "Request Submission" },
                { icon: Smartphone, title: "Parent OTP Verification" },
                { icon: ShieldCheck, title: "Staff Approval" },
                { icon: QrCode, title: "QR Code Generation" },
                { icon: ScanLine, title: "Gate Check-out" },
                { icon: LogIn, title: "Gate Check-in" },
              ].map((item, index, array) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                        <Icon size={19} />
                      </div>

                      {index !== array.length - 1 && (
                        <div className="my-1 h-6 w-px bg-blue-200" />
                      )}
                    </div>

                    <div className="flex min-h-10 items-center">
                      <p className="text-xs font-bold text-slate-700">
                        {item.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-emerald-50 p-3">
              <div className="flex items-center gap-2">
                <CircleCheck size={17} className="text-emerald-700" />

                <p className="text-xs font-bold text-emerald-800">
                  Complete Outpass Journey
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK PROCESS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="At a Glance"
            title="Seven Steps. One Connected Process."
            description="A quick overview of the major stages involved in managing an outpass."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MiniProcessCard
              icon={ClipboardList}
              title="Request"
              description="Student submits an outpass application."
            />

            <MiniProcessCard
              icon={Smartphone}
              title="Verification"
              description="Parent consent is verified through OTP."
            />

            <MiniProcessCard
              icon={ShieldCheck}
              title="Approval"
              description="Authorized staff reviews the request."
            />

            <MiniProcessCard
              icon={QrCode}
              title="QR Generation"
              description="Approved request receives a QR code."
            />

            <MiniProcessCard
              icon={LogOut}
              title="Check-Out"
              description="Gate security records student departure."
            />

            <MiniProcessCard
              icon={LogIn}
              title="Check-In"
              description="Gate security records student return."
            />

            <MiniProcessCard
              icon={History}
              title="Completion"
              description="The outpass record is updated."
            />

            <MiniProcessCard
              icon={BellRing}
              title="Status Updates"
              description="Relevant users can receive request updates."
            />
          </div>
        </div>
      </section>

      {/* DETAILED TIMELINE */}
      <section id="workflow" className="scroll-mt-28 bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Detailed Workflow"
            title="Every Stage Explained"
            description="Understand what happens at each step and which role is responsible for the activity."
          />

          <div className="mx-auto max-w-4xl space-y-10 md:space-y-12">
            {steps.map((step, index) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={index}
                isLast={index === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST TYPES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Outpass Categories"
            title="Two Types of Outpass Requests"
            description="Students can select the appropriate request type according to their requirement."
          />

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#123C78]">
                <Clock3 size={27} />
              </div>

              <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.18em] text-[#B38B3F]">
                Request Type 01
              </p>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                Hourly Outpass
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Designed for students who need permission
                to leave the hostel for a limited period
                and return within the specified time.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Departure time",
                  "Expected return time",
                  "Destination and purpose",
                  "Approval and QR verification",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600" />
                    <span className="text-xs text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                <CalendarClock size={27} />
              </div>

              <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.18em] text-[#B38B3F]">
                Request Type 02
              </p>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                House Visit
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Designed for students requesting permission
                to visit their home according to the
                applicable hostel rules and approval process.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Visit details",
                  "Departure information",
                  "Expected return information",
                  "Approval and QR verification",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600" />
                    <span className="text-xs text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* APPROVAL OUTCOMES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Request Status"
            title="What Happens After Review?"
            description="A request can move forward through approval or be closed through rejection, depending on the review outcome."
          />

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-emerald-200 bg-white p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <CircleCheck size={25} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                If Approved
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                The student can access the approved outpass
                and its QR code for gate verification.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Request status becomes approved",
                  "QR code is generated",
                  "Student presents QR at the gate",
                  "Security records departure and return",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 text-emerald-600" />
                    <span className="text-xs text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-rose-200 bg-white p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                <CircleX size={25} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                If Rejected
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                The request is marked as rejected, and
                the student can review its status and
                recorded rejection reason.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Request status becomes rejected",
                  "Rejection reason can be recorded",
                  "Student can view the status",
                  "Request remains in history",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 text-rose-600" />
                    <span className="text-xs text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* RESPONSIBILITIES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Role Responsibilities"
            title="Who Does What?"
            description="Each role participates in a specific stage of the hostel outpass process."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <MiniProcessCard
              icon={GraduationCap}
              title="Student"
              description="Submits requests, tracks status and presents the approved QR code."
            />

            <MiniProcessCard
              icon={Smartphone}
              title="Parent"
              description="Provides consent through the OTP verification process."
            />

            <MiniProcessCard
              icon={Users}
              title="Caretaker"
              description="Processes assigned requests within permitted responsibilities."
            />

            <MiniProcessCard
              icon={Building2}
              title="Hostel Admin"
              description="Reviews and manages requests for the assigned hostel."
            />

            <MiniProcessCard
              icon={ScanLine}
              title="Gate Security"
              description="Scans QR codes and records student entry and exit."
            />

            <MiniProcessCard
              icon={ShieldCheck}
              title="Super Admin"
              description="Oversees system users, configuration and institution-wide records."
            />

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F5F7FB] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#123C78] px-6 py-14 text-center sm:px-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <ShieldCheck size={28} />
          </div>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Ready to Explore the Hostel Outpass Portal?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Access the portal and explore the digital
            outpass experience through your assigned role.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:bg-blue-50"
            >
              Access Portal
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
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
