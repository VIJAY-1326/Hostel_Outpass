
import {
  Users,
  GraduationCap,
  UserCog,
  ShieldCheck,
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Building2,
  DoorOpen,
  QrCode,
  Activity,
  CalendarDays,
  Download,
  ChevronRight,
  Bell,
} from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "2,450",
    change: "+12.5%",
    positive: true,
    description: "Across all hostel blocks",
    icon: GraduationCap,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Hostel Admins",
    value: "08",
    change: "+2.4%",
    positive: true,
    description: "Boys & girls hostels",
    icon: UserCog,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    title: "Caretakers",
    value: "24",
    change: "+4.8%",
    positive: true,
    description: "Assigned to hostel blocks",
    icon: ShieldCheck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    title: "Total Outpasses",
    value: "1,284",
    change: "+8.2%",
    positive: true,
    description: "This month",
    icon: ClipboardList,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

const requests = [
  {
    name: "Rahul Kumar",
    id: "22A91A0501",
    type: "Hourly Outpass",
    hostel: "Boys Hostel",
    date: "04 Dec 2026",
    status: "Pending",
    initials: "RK",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Sneha Reddy",
    id: "22A91A0502",
    type: "House Visit",
    hostel: "Girls Hostel",
    date: "04 Dec 2026",
    status: "Approved",
    initials: "SR",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Arjun Kumar",
    id: "22A91A0503",
    type: "Hourly Outpass",
    hostel: "Boys Hostel",
    date: "03 Dec 2026",
    status: "Rejected",
    initials: "AK",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Priya Sharma",
    id: "22A91A0504",
    type: "House Visit",
    hostel: "Girls Hostel",
    date: "03 Dec 2026",
    status: "Approved",
    initials: "PS",
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Vikram Sai",
    id: "22A91A0505",
    type: "Hourly Outpass",
    hostel: "Boys Hostel",
    date: "03 Dec 2026",
    status: "Pending",
    initials: "VS",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const activity = [
  {
    title: "New outpass application",
    description: "Rahul Kumar submitted an hourly outpass request.",
    time: "10 minutes ago",
    icon: ClipboardList,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Outpass approved",
    description: "Sneha Reddy's house visit was approved.",
    time: "35 minutes ago",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Caretaker assigned",
    description: "A caretaker was assigned to Boys Hostel Block A.",
    time: "1 hour ago",
    icon: UserCog,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Gate check-in recorded",
    description: "A student completed the return transaction.",
    time: "2 hours ago",
    icon: QrCode,
    color: "bg-orange-50 text-orange-600",
  },
];

const weeklyData = [
  { day: "Mon", value: 48 },
  { day: "Tue", value: 72 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 88 },
  { day: "Fri", value: 64 },
  { day: "Sat", value: 42 },
  { day: "Sun", value: 30 },
];

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {item.title}
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-800">
            {item.value}
          </h3>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg}`}>
          <Icon size={21} className={item.iconColor} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className={`flex items-center gap-1 text-xs font-semibold ${item.positive ? "text-emerald-600" : "text-red-500"}`}>
          {item.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {item.change}
        </span>
        <span className="text-xs text-slate-400">
          {item.description}
        </span>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-amber-50 text-amber-700",
    Approved: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-red-50 text-red-600",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-bold text-slate-800">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export default function SuperAdminDashboard() {
  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-7">

      {/* PAGE HEADER */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Super Admin</span>
            <ChevronRight size={13} />
            <span className="font-medium text-[#123C78]">Dashboard</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage your entire hostel outpass system.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600">
            <CalendarDays size={16} className="text-slate-400" />
            December 2026
          </div>

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d2e60]"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* WELCOME CARD */}
     
      {/* REQUEST SUMMARY + HOSTEL OVERVIEW */}
      <section className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* REQUEST SUMMARY */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <SectionHeader
            title="Outpass Request Overview"
            subtitle="Summary of all outpass applications"
            action={
              <button className="text-xs font-semibold text-[#123C78] hover:underline">
                View all
              </button>
            }
          />

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg bg-blue-50 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <ClipboardList size={18} />
              </div>
              <p className="mt-4 text-xs text-slate-500">Total Requests</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">1,284</h3>
            </div>

            <div className="rounded-lg bg-amber-50 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                <Clock3 size={18} />
              </div>
              <p className="mt-4 text-xs text-slate-500">Pending</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">86</h3>
            </div>

            <div className="rounded-lg bg-emerald-50 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={18} />
              </div>
              <p className="mt-4 text-xs text-slate-500">Approved</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">1,142</h3>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 text-red-600">
                <XCircle size={18} />
              </div>
              <p className="mt-4 text-xs text-slate-500">Rejected</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">56</h3>
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-2 flex justify-between text-xs">
              <span className="font-medium text-slate-600">
                Request processing overview
              </span>
              <span className="font-semibold text-slate-700">88.9%</span>
            </div>

            <div className="flex h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div className="w-[88.9%] bg-emerald-500" />
              <div className="w-[6.7%] bg-amber-400" />
              <div className="flex-1 bg-red-400" />
            </div>

            <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Approved
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Pending
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                Rejected
              </span>
            </div>
          </div>
        </div>

        {/* HOSTEL OVERVIEW */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <SectionHeader
            title="Hostel Overview"
            subtitle="Block-wise management"
          />

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Building2 size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Boys Hostel</p>
                    <p className="text-xs text-slate-400">1,450 Students</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-700">72%</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[72%] rounded-full bg-blue-600" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                    <Building2 size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Girls Hostel</p>
                    <p className="text-xs text-slate-400">1,000 Students</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-700">58%</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[58%] rounded-full bg-pink-500" />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
            <div>
              <p className="text-xs text-slate-400">Total Blocks</p>
              <p className="mt-1 text-xl font-bold text-slate-800">08</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Total Rooms</p>
              <p className="mt-1 text-xl font-bold text-slate-800">420</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHART + QUICK INFO */}
      <section className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* WEEKLY CHART */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <SectionHeader
            title="Outpass Activity"
            subtitle="Weekly application activity"
            action={
              <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none">
                <option>This Week</option>
                <option>This Month</option>
              </select>
            }
          />

          <div className="mt-8 flex h-48 items-end justify-around gap-3 border-b border-l border-slate-100 px-3 pb-0">
            {weeklyData.map((item) => (
              <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-[10px] font-semibold text-slate-400">
                  {item.value}
                </span>
                <div
                  className="w-full max-w-12 rounded-t-md bg-[#315D9C] transition-all duration-300 hover:bg-[#123C78]"
                  style={{ height: `${item.value}%` }}
                  title={`${item.value} requests`}
                />
                <span className="mt-1 text-[10px] text-slate-400">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK SYSTEM INFO */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <SectionHeader
            title="System Overview"
            subtitle="Current system records"
          />

          <div className="mt-5 space-y-4">
            {[
              {
                label: "Hostel Admins",
                value: "08",
                icon: UserCog,
                color: "text-violet-600 bg-violet-50",
              },
              {
                label: "Security Staff",
                value: "12",
                icon: ShieldCheck,
                color: "text-emerald-600 bg-emerald-50",
              },
              {
                label: "QR Codes Generated",
                value: "986",
                icon: QrCode,
                color: "text-blue-600 bg-blue-50",
              },
              {
                label: "Gate Transactions",
                value: "1,850",
                icon: DoorOpen,
                color: "text-orange-600 bg-orange-50",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                    <Icon size={18} />
                  </div>
                  <p className="flex-1 text-sm text-slate-600">{item.label}</p>
                  <p className="text-sm font-bold text-slate-800">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECENT REQUESTS TABLE */}
      <section className="mb-7 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="p-5">
          <SectionHeader
            title="Recent Outpass Requests"
            subtitle="Latest applications across all hostel blocks"
            action={
              <button className="text-xs font-semibold text-[#123C78] hover:underline">
                View all requests
              </button>
            }
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50">
                {[
                  "Student",
                  "Request Type",
                  "Hostel",
                  "Applied Date",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3.5 text-xs font-semibold text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr
                  key={request.id}
                  className="border-b border-slate-100 transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${request.color}`}>
                        {request.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {request.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {request.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {request.type}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {request.hostel}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {request.date}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={request.status} />
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      aria-label={`More actions for ${request.name}`}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* RECENT ACTIVITY */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <SectionHeader
          title="Recent Activities"
          subtitle="Latest system activities and updates"
          action={
            <button className="flex items-center gap-1 text-xs font-semibold text-[#123C78] hover:underline">
              View activity logs
              <ChevronRight size={14} />
            </button>
          }
        />

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {activity.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-700">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-2 text-[10px] text-slate-400">
                    {item.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER NOTE */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <p>Hostel Outpass Management System</p>
        <p className="flex items-center gap-1.5">
          <Activity size={13} />
          Super Admin Control Panel
        </p>
      </div>
    </div>
  );
}
