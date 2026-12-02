
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  ClipboardList,
  Clock3,
  CheckCircle2,
  DoorOpen,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Download,
  Search,
  Bell,
  ShieldCheck,
  Building2,
  ArrowRight,
  Activity,
  ClockAlert,
  QrCode,
  FileText,
  CircleCheck,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

// -------------------- DEMO DATA --------------------

const stats = [
  {
    title: "Total Students",
    value: "1,248",
    change: "+8.2%",
    positive: true,
    description: "Compared to last month",
    icon: Users,
    color: "blue",
    link: "/hostel-admin/hostel-students",
  },
  {
    title: "Pending Requests",
    value: "38",
    change: "+12.5%",
    positive: false,
    description: "Awaiting approval",
    icon: Clock3,
    color: "amber",
    link: "/hostel-admin/pending-approvals",
  },
  {
    title: "Approved Outpasses",
    value: "856",
    change: "+6.4%",
    positive: true,
    description: "This academic year",
    icon: CheckCircle2,
    color: "emerald",
    link: "/hostel-admin/approved-outpasses",
  },
  {
    title: "Currently Outside",
    value: "24",
    change: "-3.1%",
    positive: true,
    description: "Students outside hostel",
    icon: DoorOpen,
    color: "violet",
    link: "/hostel-admin/gate-reports",
  },
];

const weeklyData = [
  { day: "Mon", requests: 42, approved: 32 },
  { day: "Tue", requests: 58, approved: 45 },
  { day: "Wed", requests: 48, approved: 38 },
  { day: "Thu", requests: 76, approved: 61 },
  { day: "Fri", requests: 65, approved: 52 },
  { day: "Sat", requests: 88, approved: 70 },
  { day: "Sun", requests: 54, approved: 43 },
];

const initialActivities = [
  {
    id: 1,
    title: "New outpass request submitted",
    description: "Arjun Kumar · 22CS101",
    time: "5 minutes ago",
    type: "request",
    status: "Pending",
  },
  {
    id: 2,
    title: "Outpass request approved",
    description: "Priya Sharma · 22CS115",
    time: "18 minutes ago",
    type: "approved",
    status: "Approved",
  },
  {
    id: 3,
    title: "Student checked out at main gate",
    description: "Rahul Reddy · 22CS120",
    time: "32 minutes ago",
    type: "gate",
    status: "Checked out",
  },
  {
    id: 4,
    title: "Late return alert recorded",
    description: "Kiran Kumar · 22CS145",
    time: "1 hour ago",
    type: "late",
    status: "Alert",
  },
  {
    id: 5,
    title: "Student checked in successfully",
    description: "Sneha Rao · 22CS132",
    time: "2 hours ago",
    type: "gate",
    status: "Checked in",
  },
];

const quickActions = [
  {
    title: "Outpass Requests",
    description: "Review student requests",
    icon: ClipboardList,
    color: "blue",
    link: "/hostel-admin/outpass-requests",
  },
  {
    title: "OTP Verification",
    description: "Check parent verification",
    icon: ShieldCheck,
    color: "emerald",
    link: "/hostel-admin/otp-verification",
  },
  {
    title: "Student Management",
    description: "Manage hostel students",
    icon: Users,
    color: "violet",
    link: "/hostel-admin/hostel-students",
  },
  {
    title: "Gate Transactions",
    description: "View entry and exit logs",
    icon: QrCode,
    color: "amber",
    link: "/hostel-admin/gate-transactions",
  },
];

const occupancy = [
  {
    name: "Boys Hostel",
    occupied: 428,
    capacity: 500,
    color: "bg-blue-600",
    text: "text-blue-700",
  },
  {
    name: "Girls Hostel",
    occupied: 382,
    capacity: 450,
    color: "bg-violet-600",
    text: "text-violet-700",
  },
];

// -------------------- HELPER FUNCTIONS --------------------

const getActivityIcon = (type) => {
  const icons = {
    request: ClipboardList,
    approved: CircleCheck,
    gate: ShieldCheck,
    late: ClockAlert,
  };

  return icons[type] || Activity;
};

const getActivityColor = (type) => {
  const colors = {
    request: "bg-amber-50 text-amber-600",
    approved: "bg-emerald-50 text-emerald-600",
    gate: "bg-blue-50 text-blue-600",
    late: "bg-rose-50 text-rose-600",
  };

  return colors[type] || "bg-slate-100 text-slate-600";
};

// -------------------- STAT CARD --------------------

function StatCard({ item }) {
  const Icon = item.icon;

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
  };

  return (
    <Link
      to={item.link}
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${colorStyles[item.color]}`}
        >
          <Icon size={23} />
        </div>

        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            item.positive
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {item.positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {item.change}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-slate-500">{item.title}</p>
        <h3 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          {item.value}
        </h3>
        <p className="mt-2 text-xs text-slate-400">{item.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs font-medium text-slate-500">
          View details
        </span>
        <ArrowRight
          size={16}
          className="text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-blue-600"
        />
      </div>
    </Link>
  );
}

// -------------------- SECTION HEADING --------------------

function SectionHeading({ title, description, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>

      {action}
    </div>
  );
}

// -------------------- HOSTEL OCCUPANCY --------------------

function OccupancyCard() {
  const totalOccupied = occupancy.reduce(
    (sum, item) => sum + item.occupied,
    0
  );

  const totalCapacity = occupancy.reduce(
    (sum, item) => sum + item.capacity,
    0
  );

  const percentage = Math.round((totalOccupied / totalCapacity) * 100);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg">
      <SectionHeading
        title="Hostel Occupancy"
        description="Current room utilization"
        action={
          <Link
            to="/hostel-admin/rooms-occupancy"
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Details <ChevronRight size={16} />
          </Link>
        }
      />

      <div className="flex items-center gap-5 rounded-xl bg-slate-50 p-4">
        <div
          className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#2563eb ${percentage}%, #e2e8f0 ${percentage}% 100%)`,
          }}
        >
          <div className="flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full bg-white">
            <span className="text-xl font-bold text-slate-900">
              {percentage}%
            </span>
            <span className="text-[10px] text-slate-400">Occupied</span>
          </div>
        </div>

        <div>
          <p className="text-2xl font-bold text-slate-900">
            {totalOccupied.toLocaleString()}
            <span className="ml-1 text-sm font-medium text-slate-400">
              / {totalCapacity.toLocaleString()}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Total occupied beds
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-600">
            {totalCapacity - totalOccupied} beds available
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {occupancy.map((item) => {
          const percent = Math.round(
            (item.occupied / item.capacity) * 100
          );

          return (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  {item.name}
                </span>
                <span className={`text-sm font-bold ${item.text}`}>
                  {percent}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="mt-1.5 flex justify-between text-xs text-slate-400">
                <span>{item.occupied} occupied</span>
                <span>{item.capacity} total beds</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// -------------------- WEEKLY ANALYTICS --------------------

function WeeklyChart({ period, onPeriodChange }) {
  const data = useMemo(() => {
    if (period === "30") {
      return weeklyData.map((item, index) => ({
        ...item,
        requests: item.requests * 4 + index * 3,
        approved: item.approved * 4 + index * 2,
      }));
    }

    if (period === "90") {
      return weeklyData.map((item, index) => ({
        ...item,
        requests: item.requests * 10 + index * 8,
        approved: item.approved * 10 + index * 5,
      }));
    }

    return weeklyData;
  }, [period]);

  const maxValue = Math.max(...data.map((item) => item.requests)) + 10;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg">
      <SectionHeading
        title="Outpass Analytics"
        description="Requests and approvals overview"
        action={
          <select
            value={period}
            onChange={(event) => onPeriodChange(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 outline-none transition focus:border-blue-500"
            aria-label="Select analytics period"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        }
      />

      <div className="mb-5 flex flex-wrap gap-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          <span className="text-xs text-slate-500">Requests</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className="text-xs text-slate-500">Approved</span>
        </div>
      </div>

      <div className="flex h-52 items-end justify-between gap-2 border-b border-l border-slate-100 px-2 pb-2">
        {data.map((item) => (
          <div
            key={item.day}
            className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex h-full w-full items-end justify-center gap-1">
              <div
                title={`${item.requests} requests`}
                className="w-[38%] max-w-7 rounded-t-md bg-blue-600 transition-all duration-500 group-hover:bg-blue-700"
                style={{
                  height: `${(item.requests / maxValue) * 100}%`,
                }}
              />

              <div
                title={`${item.approved} approved`}
                className="w-[38%] max-w-7 rounded-t-md bg-emerald-500 transition-all duration-500 group-hover:bg-emerald-600"
                style={{
                  height: `${(item.approved / maxValue) * 100}%`,
                }}
              />
            </div>

            <span className="text-[11px] font-medium text-slate-400">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3">
        <div>
          <p className="text-xs text-blue-700">Approval performance</p>
          <p className="mt-0.5 text-lg font-bold text-blue-900">82.5%</p>
        </div>
        <TrendingUp className="text-blue-600" size={25} />
      </div>
    </div>
  );
}

// -------------------- QUICK ACTIONS --------------------

function QuickActions() {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600",
    violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-600",
    amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-500",
  };

  return (
    <section>
      <SectionHeading
        title="Quick Actions"
        description="Frequently used hostel administration modules"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              to={action.link}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:text-white ${colorStyles[action.color]}`}
              >
                <Icon size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-slate-800">
                  {action.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {action.description}
                </p>
              </div>

              <ArrowUpRight
                size={17}
                className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// -------------------- RECENT ACTIVITIES --------------------

function RecentActivities() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredActivities = initialActivities.filter((activity) =>
    `${activity.title} ${activity.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const visibleActivities = showAll
    ? filteredActivities
    : filteredActivities.slice(0, 4);

  const handleExport = () => {
    const rows = [
      ["Activity", "Description", "Time", "Status"],
      ...filteredActivities.map((item) => [
        item.title,
        item.description,
        item.time,
        item.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "hostel-admin-activities.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Recent Activities
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest hostel operations and student movements
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 sm:flex-none">
            <Search size={15} className="shrink-0 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search activity..."
              className="w-full min-w-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 sm:w-40"
              aria-label="Search activities"
            />
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      <div className="space-y-1">
        {visibleActivities.length > 0 ? (
          visibleActivities.map((activity) => {
            const Icon = getActivityIcon(activity.type);

            return (
              <div
                key={activity.id}
                className="group flex flex-col gap-3 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${getActivityColor(activity.type)}`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800 transition-colors group-hover:text-blue-700">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {activity.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      activity.type === "approved"
                        ? "bg-emerald-50 text-emerald-700"
                        : activity.type === "late"
                        ? "bg-rose-50 text-rose-700"
                        : activity.type === "request"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {activity.status}
                  </span>

                  <span className="whitespace-nowrap text-xs text-slate-400">
                    {activity.time}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-10 text-center">
            <Search className="mx-auto mb-2 text-slate-300" size={28} />
            <p className="text-sm font-semibold text-slate-600">
              No activities found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try another search term.
            </p>
          </div>
        )}
      </div>

      {filteredActivities.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:bg-blue-50"
        >
          {showAll ? "Show Less" : "View All Activities"}
          <ArrowRight
            size={16}
            className={`transition-transform ${showAll ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </section>
  );
}

// -------------------- ADDITIONAL LINKS --------------------

function BottomLinks() {
  const links = [
    {
      title: "Late Return Alerts",
      description: "Review delayed student returns",
      icon: ClockAlert,
      link: "/hostel-admin/late-returns",
      style: "border-rose-100 bg-rose-50/70",
      iconStyle: "bg-rose-100 text-rose-600",
      arrowStyle: "text-rose-500",
    },
    {
      title: "QR Code Records",
      description: "Manage student QR records",
      icon: QrCode,
      link: "/hostel-admin/qr-code-records",
      style: "border-blue-100 bg-blue-50/70",
      iconStyle: "bg-blue-100 text-blue-600",
      arrowStyle: "text-blue-500",
    },
    {
      title: "Hostel Reports",
      description: "View hostel performance reports",
      icon: FileText,
      link: "/hostel-admin/gate-reports",
      style: "border-emerald-100 bg-emerald-50/70",
      iconStyle: "bg-emerald-100 text-emerald-600",
      arrowStyle: "text-emerald-500",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {links.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            to={item.link}
            className={`group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${item.style}`}
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
            >
              <Icon size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-800">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {item.description}
              </p>
            </div>

            <ChevronRight
              size={18}
              className={`transition-transform group-hover:translate-x-1 ${item.arrowStyle}`}
            />
          </Link>
        );
      })}
    </section>
  );
}

// -------------------- MAIN DASHBOARD --------------------

export default function HostelAdminDashboard() {
  const [chartPeriod, setChartPeriod] = useState("7");

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-7">

        {/* PAGE HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <Building2 size={14} />
              Hostel Administration
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard Overview
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Monitor hostel operations, student activities and outpass requests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 shadow-sm">
              <CalendarDays size={16} className="text-blue-600" />
              <span>{today}</span>
            </div>

            <Link
              to="/hostel-admin/notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
            </Link>
          </div>
        </header>

        {/* DEMO NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <Activity size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Dashboard preview
            </p>
            <p className="mt-0.5 text-xs leading-5 text-blue-700">
              The displayed statistics and activity records are sample data.
              Connect your backend to show live hostel information.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Overview Statistics
            </h2>
            <span className="text-xs font-medium text-slate-400">
              Academic Year 2026–2027
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        {/* ANALYTICS */}

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <WeeklyChart
            period={chartPeriod}
            onPeriodChange={setChartPeriod}
          />

          <OccupancyCard />
        </section>

        {/* QUICK ACTIONS */}

        <QuickActions />

        {/* RECENT ACTIVITIES */}

        <RecentActivities />

        {/* BOTTOM LINKS */}

        <BottomLinks />

        {/* FOOTER */}

        <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Hostel Admin Dashboard
        </footer>
      </div>
    </div>
  );
}
