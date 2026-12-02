
import React from "react";
import {
  ShieldCheck, LogOut, LogIn, Clock, Users,
  QrCode, ArrowUpRight, ArrowDownRight,
  Activity, CheckCircle2, AlertTriangle,
  CalendarDays, Eye
} from "lucide-react";

const stats = [
  {
    title: "Today's Check-Outs",
    value: "124",
    change: "+12.5%",
    icon: LogOut,
    color: "blue",
    trend: "up",
  },
  {
    title: "Today's Check-Ins",
    value: "98",
    change: "+8.2%",
    icon: LogIn,
    color: "emerald",
    trend: "up",
  },
  {
    title: "Students Outside",
    value: "26",
    change: "Currently outside",
    icon: Users,
    color: "violet",
  },
  {
    title: "Late Returns",
    value: "04",
    change: "Requires attention",
    icon: AlertTriangle,
    color: "red",
  },
];

const transactions = [
  {
    id: "OP-2026-1042",
    student: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    time: "09:42 AM",
    type: "Check-Out",
    status: "Success",
  },
  {
    id: "OP-2026-1041",
    student: "Priya Sharma",
    roll: "23A91A0502",
    hostel: "Girls Hostel - B",
    time: "09:30 AM",
    type: "Check-In",
    status: "Success",
  },
  {
    id: "OP-2026-1040",
    student: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    time: "09:15 AM",
    type: "Check-Out",
    status: "Success",
  },
  {
    id: "OP-2026-1039",
    student: "Sneha Reddy",
    roll: "23A91A0504",
    hostel: "Girls Hostel - B",
    time: "08:55 AM",
    type: "Check-In",
    status: "Success",
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-700",
  emerald: "bg-emerald-50 text-emerald-700",
  violet: "bg-violet-50 text-violet-700",
  red: "bg-red-50 text-red-700",
};

export default function SecurityDashboard() {
  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
              <ShieldCheck size={17} />
              Security Monitoring
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Security Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Monitor student movements and gate transactions.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
            <CalendarDays size={17} className="text-blue-700" />
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="/security/scan-qr-code"
            className="flex items-center justify-between rounded-2xl bg-[#123C78] p-5 text-white shadow-sm transition hover:bg-[#0D3062]"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-white/15 p-3">
                <QrCode size={26} />
              </div>
              <div>
                <h3 className="font-semibold">Scan QR Code</h3>
                <p className="mt-1 text-xs text-blue-100">
                  Verify student outpass
                </p>
              </div>
            </div>
            <ArrowUpRight size={20} />
          </a>

          <a
            href="/security/manual-qr-reference"
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Activity size={26} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Manual QR Reference
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Search using outpass ID
                </p>
              </div>
            </div>
            <ArrowUpRight size={20} className="text-slate-400" />
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${colorStyles[item.color]}`}>
                    <Icon size={22} />
                  </div>
                  {item.trend && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <ArrowUpRight size={14} />
                      {item.change}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm font-medium text-slate-500">
                  {item.title}
                </p>
                <h2 className="mt-1 text-3xl font-bold text-slate-900">
                  {item.value}
                </h2>
                {!item.trend && (
                  <p className="mt-2 text-xs text-slate-400">{item.change}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Transactions */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Recent Gate Transactions
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Latest student entry and exit records
                </p>
              </div>
              <a
                href="/security/recent-transactions"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                View All
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Student</th>
                    <th className="px-5 py-4 font-semibold">Outpass ID</th>
                    <th className="px-5 py-4 font-semibold">Time</th>
                    <th className="px-5 py-4 font-semibold">Type</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.student}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item.roll}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.id}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.time}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          item.type === "Check-Out"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                          <CheckCircle2 size={14} />
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Gate Status */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">Gate Overview</h2>
            <p className="mt-1 text-xs text-slate-500">
              Today's movement summary
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Check-Outs</span>
                  <span className="font-bold text-slate-800">124</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[78%] rounded-full bg-blue-600" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Check-Ins</span>
                  <span className="font-bold text-slate-800">98</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[63%] rounded-full bg-emerald-500" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Students Outside</span>
                  <span className="font-bold text-slate-800">26</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[25%] rounded-full bg-violet-500" />
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-red-100 bg-red-50 p-4">
              <div className="flex items-center gap-2 text-red-700">
                <AlertTriangle size={18} />
                <span className="text-sm font-bold">Late Return Alert</span>
              </div>
              <p className="mt-2 text-2xl font-bold text-red-700">04 Students</p>
              <a
                href="/security/late-returns"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
              >
                View late returns <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <Eye size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Security staff can verify approved outpasses and record student
            check-out/check-in transactions. Final outpass approval is handled
            by the Hostel Admin.
          </p>
        </div>
      </div>
    </div>
  );
}
