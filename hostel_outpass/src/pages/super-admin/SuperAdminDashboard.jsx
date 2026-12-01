
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  Building2,
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Activity,
  QrCode,
  ArrowLeftRight,
  ClockAlert,
  UserPlus,
  FileText,
  Settings,
  Eye,
  TrendingUp,
  MoreHorizontal,
  Sparkles,
  ChevronRight,
  CircleCheck,
  Workflow,
} from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "2,450",
    change: "+12.5%",
    positive: true,
    icon: GraduationCap,
    color: "blue",
    description: "Compared to last month",
  },
  {
    title: "Total Staff",
    value: "86",
    change: "+4.2%",
    positive: true,
    icon: Users,
    color: "violet",
    description: "All registered staff",
  },
  {
    title: "Hostel Blocks",
    value: "12",
    change: "Active",
    positive: true,
    icon: Building2,
    color: "orange",
    description: "Across the institution",
  },
  {
    title: "Total Outpasses",
    value: "1,284",
    change: "+8.4%",
    positive: true,
    icon: ClipboardList,
    color: "teal",
    description: "This month",
  },
];

const outpassStats = [
  {
    title: "Pending",
    value: 48,
    icon: Clock,
    color: "orange",
    description: "Awaiting approval",
  },
  {
    title: "Approved",
    value: 856,
    icon: CheckCircle2,
    color: "green",
    description: "Successfully approved",
  },
  {
    title: "Rejected",
    value: 124,
    icon: XCircle,
    color: "red",
    description: "Rejected requests",
  },
  {
    title: "Currently Outside",
    value: 32,
    icon: Activity,
    color: "blue",
    description: "Students outside hostel",
  },
];

const activityData = [
  {
    title: "New Student Registered",
    description: "Student account created successfully",
    time: "10 minutes ago",
    icon: UserPlus,
    color: "blue",
  },
  {
    title: "Outpass Approved",
    description: "An outpass request was approved",
    time: "25 minutes ago",
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "New Hostel Admin Added",
    description: "A hostel administrator was registered",
    time: "1 hour ago",
    icon: ShieldCheck,
    color: "violet",
  },
  {
    title: "Gate Check-in Recorded",
    description: "Student returned to the hostel",
    time: "2 hours ago",
    icon: ArrowLeftRight,
    color: "orange",
  },
];

const weeklyData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 70 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 65 },
  { day: "Sat", value: 40 },
  { day: "Sun", value: 75 },
];

const quickActions = [
  {
    title: "Add New User",
    description: "Register a student or staff member",
    icon: UserPlus,
    path: "/super-admin/users",
    color: "blue",
  },
  {
    title: "Hostel Blocks",
    description: "Manage blocks and rooms",
    icon: Building2,
    path: "/super-admin/hostel-blocks",
    color: "violet",
  },
  {
    title: "Gate Transactions",
    description: "View entry and exit records",
    icon: ArrowLeftRight,
    path: "/super-admin/gate-transactions",
    color: "teal",
  },
  {
    title: "View Reports",
    description: "Institution performance reports",
    icon: FileText,
    path: "/super-admin/reports",
    color: "orange",
  },
];

const workflowSteps = [
  "Student Request",
  "Parent OTP",
  "OTP Verification",
  "Approval",
  "QR Generation",
  "Gate Check-out",
  "Gate Check-in",
  "Completion",
];

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-[17px] font-bold tracking-tight text-slate-800">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function StatCard({ item, index }) {
  const Icon = item.icon;

  const colors = {
    blue: {
      icon: "bg-blue-50 text-blue-700",
      glow: "group-hover:bg-blue-600",
      accent: "bg-blue-600",
    },
    violet: {
      icon: "bg-violet-50 text-violet-700",
      glow: "group-hover:bg-violet-600",
      accent: "bg-violet-600",
    },
    orange: {
      icon: "bg-orange-50 text-orange-700",
      glow: "group-hover:bg-orange-500",
      accent: "bg-orange-500",
    },
    teal: {
      icon: "bg-teal-50 text-teal-700",
      glow: "group-hover:bg-teal-600",
      accent: "bg-teal-600",
    },
  };

  const style = colors[item.color];

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.09)]"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-center justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:text-white ${style.icon} ${style.glow}`}
        >
          <Icon size={23} strokeWidth={1.9} />
        </div>

        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
          {item.positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {item.change}
        </span>
      </div>

      <div className="relative mt-5">
        <p className="text-[13px] font-medium text-slate-500">
          {item.title}
        </p>
        <h3 className="mt-1 text-[29px] font-bold tracking-tight text-slate-900">
          {item.value}
        </h3>
        <p className="mt-1 text-[11px] text-slate-400">
          {item.description}
        </p>
      </div>

      <div className={`absolute bottom-0 left-0 h-[3px] w-0 ${style.accent} transition-all duration-500 group-hover:w-full`} />
    </div>
  );
}

function SuperAdminDashboard() {
  const [period, setPeriod] = useState("7 Days");

  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const getChartValue = (value) => {
    if (period === "30 Days") return Math.round(value * 3);
    if (period === "90 Days") return Math.round(value * 9);
    return value;
  };

  const outpassColors = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-rose-50 text-rose-600",
    blue: "bg-blue-50 text-blue-600",
  };

  const activityColors = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    violet: "bg-violet-50 text-violet-700 ring-violet-100",
    orange: "bg-orange-50 text-orange-700 ring-orange-100",
  };

  const quickColors = {
    blue: "bg-blue-50 text-blue-700 group-hover:bg-blue-600",
    violet: "bg-violet-50 text-violet-700 group-hover:bg-violet-600",
    teal: "bg-teal-50 text-teal-700 group-hover:bg-teal-600",
    orange: "bg-orange-50 text-orange-700 group-hover:bg-orange-500",
  };

  return (
    <div className="min-h-full space-y-7 pb-5">

      {/* WELCOME HEADER */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-r from-[#102F60] via-[#16447F] to-[#245C9C] px-6 py-7 text-white shadow-lg shadow-blue-950/10 sm:px-8 sm:py-8">
        <div className="absolute -right-16 -top-28 -z-10 h-72 w-72 rounded-full border-[35px] border-white/[0.06]" />
        <div className="absolute -bottom-36 right-40 -z-10 h-72 w-72 rounded-full bg-blue-300/[0.08] blur-2xl" />
        <div className="absolute right-8 top-8 -z-10 hidden h-32 w-32 rounded-full border border-white/10 sm:block" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-blue-100 backdrop-blur-sm">
              <Sparkles size={13} />
              ADMINISTRATION OVERVIEW
            </div>

            <p className="text-sm font-medium text-blue-100">
              Welcome back, Administrator
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Super Admin Dashboard
            </h1>

            <p className="mt-2 max-w-xl text-[13px] leading-6 text-blue-100/80">
              Monitor your institution, manage hostel operations and oversee
              the complete outpass management system.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-medium text-white backdrop-blur-md">
              <CalendarDays size={17} />
              {currentDate}
            </div>

            <Link
              to="/super-admin/reports"
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#123C78] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-lg"
            >
              <FileText size={16} />
              View Reports
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="relative mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-[11px] text-blue-100/90">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
            Dashboard active
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={14} />
            Super Admin Access
          </span>
          <span className="flex items-center gap-2">
            <Activity size={14} />
            Institution-wide monitoring
          </span>
        </div>
      </section>

      {/* INSTITUTION OVERVIEW */}
      <section>
        <SectionHeading
          title="Institution Overview"
          subtitle="A quick snapshot of your hostel management system"
          action={
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Demo Data
            </span>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <StatCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* OUTPASS STATUS */}
      <section>
        <SectionHeading
          title="Outpass Overview"
          subtitle="Current status of student outpass requests"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {outpassStats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${outpassColors[item.color]}`}
                >
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium text-slate-500">
                    {item.title}
                  </p>
                  <h3 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                    {item.value}
                  </h3>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    {item.description}
                  </p>
                </div>

                <ChevronRight
                  size={17}
                  className="text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#123C78]"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* CHART AND RECENT ACTIVITY */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* WEEKLY CHART */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-shadow duration-300 hover:shadow-md sm:p-6 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#123C78]">
                  <TrendingUp size={19} />
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-slate-800">
                    Outpass Activity
                  </h2>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Outpass request activity overview
                  </p>
                </div>
              </div>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 outline-none transition hover:border-blue-300 focus:border-[#416FB5] focus:ring-2 focus:ring-blue-100"
            >
              <option>7 Days</option>
              <option>30 Days</option>
              <option>90 Days</option>
            </select>
          </div>

          <div className="mt-7 grid grid-cols-7 gap-2">
            {weeklyData.map((item) => {
              const value = getChartValue(item.value);
              const maxValue = period === "7 Days" ? 100 : period === "30 Days" ? 300 : 900;
              const height = Math.max((value / maxValue) * 100, 5);

              return (
                <div
                  key={item.day}
                  className="group flex min-w-0 flex-col items-center"
                >
                  <span className="mb-2 text-[10px] font-bold text-slate-500 opacity-0 transition-opacity group-hover:opacity-100">
                    {value}
                  </span>

                  <div className="flex h-48 w-full items-end justify-center rounded-lg bg-slate-50/80 px-1.5 pt-3 sm:px-3">
                    <div
                      className="relative w-full max-w-12 rounded-t-lg bg-gradient-to-t from-[#17477F] to-[#5D8FD0] transition-all duration-500 ease-out group-hover:from-[#123C78] group-hover:to-[#3F79BD]"
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-white/30" />
                    </div>
                  </div>

                  <span className="mt-3 text-[10px] font-semibold text-slate-500">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#416FB5]" />
            <span className="text-[11px] font-medium text-slate-500">
              Outpass requests
            </span>
            <span className="ml-auto text-[10px] text-slate-400">
              Sample chart data
            </span>
          </div>
        </section>

        {/* RECENT ACTIVITY */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-shadow duration-300 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                <Activity size={19} />
              </div>
              <div>
                <h2 className="text-[15px] font-bold text-slate-800">
                  Recent Activity
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Latest system events
                </p>
              </div>
            </div>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
              Live Feed
            </span>
          </div>

          <div className="mt-6">
            {activityData.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="group relative flex gap-3 pb-6 last:pb-0">
                  {index !== activityData.length - 1 && (
                    <span className="absolute bottom-0 left-[17px] top-9 w-px bg-slate-100" />
                  )}

                  <div
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 ${activityColors[activity.color]}`}
                  >
                    <Icon size={16} />
                  </div>

                  <div className="min-w-0 flex-1 border-b border-slate-100 pb-4 transition-colors last:border-0 group-hover:border-blue-100">
                    <p className="text-[12px] font-bold text-slate-700 transition-colors group-hover:text-[#123C78]">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-slate-400">
                      {activity.description}
                    </p>
                    <p className="mt-1.5 text-[10px] font-semibold text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* QUICK ACTIONS */}
      <section>
        <SectionHeading
          title="Quick Actions"
          subtitle="Frequently used administrative operations"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.path}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:text-white ${quickColors[action.color]}`}
                >
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[12px] font-bold text-slate-700 transition-colors group-hover:text-[#123C78]">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-[10px] leading-5 text-slate-400">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#123C78]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* SYSTEM WORKFLOW */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
              <Workflow size={20} />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-slate-800">
                Outpass Workflow
              </h2>
              <p className="mt-1 text-[11px] text-slate-400">
                Complete student outpass process
              </p>
            </div>
          </div>

          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-[#123C78]">
            8 PROCESS STEPS
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 xl:grid-cols-8">
          {workflowSteps.map((step, index) => (
            <div
              key={step}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-[13px] font-bold text-[#123C78] shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#123C78] group-hover:bg-[#123C78] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-900/15">
                {index + 1}
              </div>

              <p className="mt-3 text-[10px] font-semibold leading-5 text-slate-600 transition-colors group-hover:text-[#123C78]">
                {step}
              </p>

              {index !== workflowSteps.length - 1 && (
                <ChevronRight className="absolute -right-3 top-3 hidden text-slate-300 xl:block" size={15} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SYSTEM SHORTCUTS */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Settings size={19} />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-slate-800">
                System Overview
              </h2>
              <p className="mt-1 text-[11px] text-slate-400">
                Administrative monitoring shortcuts
              </p>
            </div>
          </div>

          <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:block">
            Quick Navigation
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            to="/super-admin/otp-verification-logs"
            className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#416FB5] shadow-sm transition-all duration-300 group-hover:bg-[#123C78] group-hover:text-white">
              <ShieldCheck size={19} />
            </div>
            <span className="min-w-0 flex-1 text-[11px] font-bold text-slate-700 group-hover:text-[#123C78]">
              OTP Verification Logs
            </span>
            <Eye size={15} className="text-slate-400 transition-colors group-hover:text-[#123C78]" />
          </Link>

          <Link
            to="/super-admin/qr-code-records"
            className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#416FB5] shadow-sm transition-all duration-300 group-hover:bg-[#123C78] group-hover:text-white">
              <QrCode size={19} />
            </div>
            <span className="min-w-0 flex-1 text-[11px] font-bold text-slate-700 group-hover:text-[#123C78]">
              QR Code Records
            </span>
            <Eye size={15} className="text-slate-400 transition-colors group-hover:text-[#123C78]" />
          </Link>

          <Link
            to="/super-admin/late-returns"
            className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#416FB5] shadow-sm transition-all duration-300 group-hover:bg-[#123C78] group-hover:text-white">
              <ClockAlert size={19} />
            </div>
            <span className="min-w-0 flex-1 text-[11px] font-bold text-slate-700 group-hover:text-[#123C78]">
              Late Return Monitoring
            </span>
            <Eye size={15} className="text-slate-400 transition-colors group-hover:text-[#123C78]" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-200/80 pt-5 text-center text-[10px] text-slate-400">
        <CircleCheck size={13} className="text-emerald-500" />
        Hostel Outpass Management System
        <span className="text-slate-300">•</span>
        Super Admin Portal
        <span className="text-slate-300">•</span>
        Demo Data
      </div>
    </div>
  );
}

export default SuperAdminDashboard;
