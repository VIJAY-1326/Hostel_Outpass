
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
  MoreHorizontal,
  CalendarDays,
  Activity,
  QrCode,
  ArrowLeftRight,
  ClockAlert,
  UserPlus,
  Plus,
  Eye,
  FileText,
  Settings,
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
  },
  {
    title: "Approved",
    value: 856,
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "Rejected",
    value: 124,
    icon: XCircle,
    color: "red",
  },
  {
    title: "Currently Outside",
    value: 32,
    icon: Activity,
    color: "blue",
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
  },
  {
    title: "Hostel Blocks",
    description: "Manage blocks and rooms",
    icon: Building2,
    path: "/super-admin/hostel-blocks",
  },
  {
    title: "Gate Transactions",
    description: "View entry and exit records",
    icon: ArrowLeftRight,
    path: "/super-admin/gate-transactions",
  },
  {
    title: "View Reports",
    description: "Institution performance reports",
    icon: FileText,
    path: "/super-admin/reports",
  },
];

function StatCard({ item }) {
  const Icon = item.icon;

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-600",
    teal: "bg-teal-50 text-teal-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[item.color]}`}>
          <Icon size={21} />
        </div>

        <button className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {item.title}
      </p>

      <div className="mt-2 flex items-center gap-2">
        <h3 className="text-2xl font-bold text-slate-800">
          {item.value}
        </h3>

        <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[11px] font-semibold text-green-600">
          <ArrowUpRight size={12} />
          {item.change}
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-400">
        {item.description}
      </p>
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

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Welcome back, Administrator
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#123C78]">
            Super Admin Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage your entire hostel management system.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
            <CalendarDays size={16} />
            {currentDate}
          </div>

          <Link
            to="/super-admin/reports"
            className="flex items-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D2E60]"
          >
            <FileText size={16} />
            Reports
          </Link>
        </div>
      </div>

      {/* OVERVIEW CARDS */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800">
            Institution Overview
          </h2>

          <span className="text-xs text-slate-400">
            Demo data
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      {/* OUTPASS STATUS */}
      <section>
        <h2 className="mb-4 text-base font-bold text-slate-800">
          Outpass Overview
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {outpassStats.map((item) => {
            const Icon = item.icon;

            const colors = {
              orange: "bg-orange-50 text-orange-600",
              green: "bg-green-50 text-green-600",
              red: "bg-red-50 text-red-600",
              blue: "bg-blue-50 text-blue-600",
            };

            return (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[item.color]}`}>
                  <Icon size={22} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-slate-800">
                    {item.value}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CHART AND ACTIVITY */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* WEEKLY CHART */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-slate-800">
                Outpass Activity
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Weekly outpass request overview
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option>7 Days</option>
              <option>30 Days</option>
              <option>90 Days</option>
            </select>
          </div>

          <div className="mt-8 flex h-56 items-end justify-around gap-3 border-b border-l border-slate-200 px-3 pb-2">
            {weeklyData.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-semibold text-slate-500">
                  {period === "7 Days" ? item.value : Math.round(item.value * (period === "30 Days" ? 3 : 9))}
                </span>

                <div
                  className="w-full max-w-12 rounded-t-md bg-[#416FB5] transition-all duration-300 hover:bg-[#123C78]"
                  style={{
                    height: `${item.value}%`,
                  }}
                />

                <span className="text-xs text-slate-400">
                  {item.day}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#416FB5]" />
            Outpass requests
            <span className="ml-auto text-slate-400">
              Sample chart data
            </span>
          </div>
        </section>

        {/* RECENT ACTIVITY */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Recent Activity
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Latest system events
              </p>
            </div>

            <Activity size={19} className="text-[#416FB5]" />
          </div>

          <div className="mt-5 space-y-5">
            {activityData.map((activity, index) => {
              const Icon = activity.icon;

              const colors = {
                blue: "bg-blue-50 text-blue-600",
                green: "bg-green-50 text-green-600",
                violet: "bg-violet-50 text-violet-600",
                orange: "bg-orange-50 text-orange-600",
              };

              return (
                <div key={index} className="flex gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${colors[activity.color]}`}>
                    <Icon size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-700">
                      {activity.title}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {activity.description}
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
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
        <h2 className="mb-4 text-base font-bold text-slate-800">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.path}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#B7CBE8] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78] transition group-hover:bg-[#123C78] group-hover:text-white">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-slate-700">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-400 transition group-hover:text-[#123C78]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* SYSTEM WORKFLOW */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-800">
              Outpass Workflow
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Complete student outpass process
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            8 Steps
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
          {[
            "Student Request",
            "Parent OTP",
            "OTP Verification",
            "Approval",
            "QR Generation",
            "Gate Check-out",
            "Gate Check-in",
            "Completion",
          ].map((step, index) => (
            <div key={step} className="relative flex flex-col items-center text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#DCE9FF] bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                {index + 1}
              </div>

              <p className="mt-3 text-xs font-semibold text-slate-600">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SYSTEM STATUS */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              System Overview
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Administrative shortcuts
            </p>
          </div>

          <Settings size={20} className="text-slate-400" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link to="/super-admin/otp-verification-logs" className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 hover:bg-blue-50">
            <ShieldCheck className="text-[#416FB5]" size={20} />
            <span className="text-sm font-medium text-slate-700">
              OTP Verification Logs
            </span>
            <Eye size={15} className="ml-auto text-slate-400" />
          </Link>

          <Link to="/super-admin/qr-code-records" className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 hover:bg-blue-50">
            <QrCode className="text-[#416FB5]" size={20} />
            <span className="text-sm font-medium text-slate-700">
              QR Code Records
            </span>
            <Eye size={15} className="ml-auto text-slate-400" />
          </Link>

          <Link to="/super-admin/late-returns" className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 hover:bg-blue-50">
            <ClockAlert className="text-[#416FB5]" size={20} />
            <span className="text-sm font-medium text-slate-700">
              Late Return Monitoring
            </span>
            <Eye size={15} className="ml-auto text-slate-400" />
          </Link>
        </div>
      </section>

      <p className="pb-2 text-center text-xs text-slate-400">
        Hostel Outpass Management System · Super Admin Portal · Demo Data
      </p>

    </div>
  );
}

export default SuperAdminDashboard;
