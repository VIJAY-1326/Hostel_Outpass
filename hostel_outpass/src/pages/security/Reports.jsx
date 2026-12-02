
import React, { useMemo, useState } from "react";
import {
  FileBarChart,
  Download,
  CalendarDays,
  Users,
  LogOut,
  LogIn,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Building2,
  FileText,
  Filter,
  RotateCcw,
} from "lucide-react";

const reportData = [
  {
    id: "OP-1042",
    student: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    date: "2026-12-02",
    checkout: "09:42 AM",
    checkin: "05:35 PM",
    status: "Completed",
  },
  {
    id: "OP-1045",
    student: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    date: "2026-12-02",
    checkout: "10:15 AM",
    checkin: "",
    status: "Active",
  },
  {
    id: "OP-1047",
    student: "Arjun Reddy",
    roll: "23A91A0507",
    hostel: "Boys Hostel - B",
    date: "2026-12-02",
    checkout: "10:30 AM",
    checkin: "",
    status: "Active",
  },
  {
    id: "OP-1038",
    student: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    date: "2026-12-01",
    checkout: "08:20 AM",
    checkin: "01:15 PM",
    status: "Completed",
  },
  {
    id: "OP-1035",
    student: "Manoj Kumar",
    roll: "23A91A0512",
    hostel: "Boys Hostel - C",
    date: "2026-11-30",
    checkout: "",
    checkin: "",
    status: "Rejected",
  },
  {
    id: "OP-1032",
    student: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    date: "2026-11-29",
    checkout: "03:30 PM",
    checkin: "06:45 PM",
    status: "Completed",
  },
  {
    id: "OP-1028",
    student: "Praveen Kumar",
    roll: "23A91A0520",
    hostel: "Boys Hostel - C",
    date: "2026-11-28",
    checkout: "08:30 AM",
    checkin: "",
    status: "Late Return",
  },
  {
    id: "OP-1025",
    student: "Sai Teja",
    roll: "23A91A0523",
    hostel: "Boys Hostel - A",
    date: "2026-11-27",
    checkout: "09:10 AM",
    checkin: "04:20 PM",
    status: "Completed",
  },
  {
    id: "OP-1022",
    student: "Naveen Kumar",
    roll: "23A91A0528",
    hostel: "Boys Hostel - B",
    date: "2026-11-26",
    checkout: "11:00 AM",
    checkin: "06:00 PM",
    status: "Completed",
  },
  {
    id: "OP-1019",
    student: "Ravi Teja",
    roll: "23A91A0530",
    hostel: "Boys Hostel - C",
    date: "2026-11-25",
    checkout: "10:00 AM",
    checkin: "",
    status: "Late Return",
  },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700",
  Active: "bg-blue-50 text-blue-700",
  Rejected: "bg-red-50 text-red-700",
  "Late Return": "bg-amber-50 text-amber-700",
};

const hostelNames = [
  "Boys Hostel - A",
  "Boys Hostel - B",
  "Boys Hostel - C",
];

export default function Reports() {
  const [period, setPeriod] = useState("All");
  const [hostel, setHostel] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filteredData = useMemo(() => {
    return reportData.filter((record) => {
      const matchesHostel =
        hostel === "All" || record.hostel === hostel;

      const matchesFrom =
        !fromDate || record.date >= fromDate;

      const matchesTo =
        !toDate || record.date <= toDate;

      const matchesPeriod = (() => {
        if (period === "All") return true;

        const recordDate = new Date(`${record.date}T00:00:00`);
        const referenceDate = new Date("2026-12-02T00:00:00");
        const days = Math.floor(
          (referenceDate - recordDate) / (1000 * 60 * 60 * 24)
        );

        if (period === "Today") return days === 0;
        if (period === "7 Days") return days >= 0 && days < 7;
        if (period === "30 Days") return days >= 0 && days < 30;

        return true;
      })();

      return matchesHostel && matchesFrom && matchesTo && matchesPeriod;
    });
  }, [period, hostel, fromDate, toDate]);

  const total = filteredData.length;
  const checkouts = filteredData.filter((r) => r.checkout).length;
  const checkins = filteredData.filter((r) => r.checkin).length;
  const lateReturns = filteredData.filter(
    (r) => r.status === "Late Return"
  ).length;
  const active = filteredData.filter(
    (r) => r.status === "Active"
  ).length;
  const completed = filteredData.filter(
    (r) => r.status === "Completed"
  ).length;
  const rejected = filteredData.filter(
    (r) => r.status === "Rejected"
  ).length;

  const hostelSummary = hostelNames.map((name) => {
    const items = filteredData.filter((r) => r.hostel === name);

    return {
      name,
      total: items.length,
      checkout: items.filter((r) => r.checkout).length,
      checkin: items.filter((r) => r.checkin).length,
      late: items.filter((r) => r.status === "Late Return").length,
    };
  });

  const dailySummary = useMemo(() => {
    const days = {};

    filteredData.forEach((record) => {
      if (!days[record.date]) {
        days[record.date] = {
          date: record.date,
          checkout: 0,
          checkin: 0,
        };
      }

      if (record.checkout) days[record.date].checkout += 1;
      if (record.checkin) days[record.date].checkin += 1;
    });

    return Object.values(days).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
  }, [filteredData]);

  const maxActivity = Math.max(
    1,
    ...dailySummary.map((day) => Math.max(day.checkout, day.checkin))
  );

  const resetFilters = () => {
    setPeriod("All");
    setHostel("All");
    setFromDate("");
    setToDate("");
  };

  const exportReport = () => {
    const headers = [
      "Outpass ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Date",
      "Check-Out",
      "Check-In",
      "Status",
    ];

    const rows = filteredData.map((r) => [
      r.id,
      r.student,
      r.roll,
      r.hostel,
      r.date,
      r.checkout || "Not Checked Out",
      r.checkin || "Not Checked In",
      r.status,
    ]);

    const csv = [headers, ...rows]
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
    const link = document.createElement("a");
    link.href = url;
    link.download = "security-movement-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
              <ShieldCheck size={17} />
              Gate Security
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Security Reports
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor gate movements and analyze outpass activity.
            </p>
          </div>

          <button
            onClick={exportReport}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D3062]"
          >
            <Download size={17} />
            Export Report
          </button>
        </div>

        {/* Report Filters */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">Report Filters</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Report Period
              </label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Records</option>
                <option value="Today">Today</option>
                <option value="7 Days">Last 7 Days</option>
                <option value="30 Days">Last 30 Days</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Hostel
              </label>
              <select
                value={hostel}
                onChange={(e) => setHostel(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Hostels</option>
                {hostelNames.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                From Date
              </label>
              <input
                type="date"
                value={fromDate}
                max={toDate || undefined}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                To Date
              </label>
              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset Filters
              </button>
            </div>
          </div>
        </section>

        {/* Main Statistics */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Movement Overview</h2>
            <span className="text-xs text-slate-400">
              Based on selected filters
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Total Outpasses"
              value={total}
              description="Total matching records"
              icon={FileBarChart}
              color="blue"
            />
            <MetricCard
              title="Check-Outs"
              value={checkouts}
              description="Recorded gate exits"
              icon={LogOut}
              color="violet"
            />
            <MetricCard
              title="Check-Ins"
              value={checkins}
              description="Recorded gate entries"
              icon={LogIn}
              color="emerald"
            />
            <MetricCard
              title="Late Returns"
              value={lateReturns}
              description="Late return records"
              icon={AlertTriangle}
              color="amber"
            />
          </div>
        </section>

        {/* Charts and Status */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Activity Chart */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Gate Activity Overview
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Daily check-out and check-in records
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  Check-Out
                </span>
                <span className="flex items-center gap-1.5 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Check-In
                </span>
              </div>
            </div>

            {dailySummary.length > 0 ? (
              <div className="mt-7 flex h-64 items-end gap-3 overflow-x-auto border-b border-slate-100 pb-2">
                {dailySummary.map((day) => (
                  <div
                    key={day.date}
                    className="flex min-w-[54px] flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-48 w-full items-end justify-center gap-1">
                      <div
                        title={`Check-Out: ${day.checkout}`}
                        className="w-4 rounded-t-md bg-blue-600 transition-all"
                        style={{
                          height: `${(day.checkout / maxActivity) * 100}%`,
                          minHeight: day.checkout ? "8px" : "0px",
                        }}
                      />
                      <div
                        title={`Check-In: ${day.checkin}`}
                        className="w-4 rounded-t-md bg-emerald-500 transition-all"
                        style={{
                          height: `${(day.checkin / maxActivity) * 100}%`,
                          minHeight: day.checkin ? "8px" : "0px",
                        }}
                      />
                    </div>

                    <span className="whitespace-nowrap text-[10px] text-slate-400">
                      {new Date(`${day.date}T00:00:00`).toLocaleDateString(
                        "en-IN",
                        { day: "2-digit", month: "short" }
                      )}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState message="No activity available for this filter." />
            )}

            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>Activity based on available sample records</span>
              <span>{dailySummary.length} days</span>
            </div>
          </section>

          {/* Status Breakdown */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Outpass Status</h2>
            <p className="mt-1 text-xs text-slate-500">
              Current status distribution
            </p>

            <div className="mt-6 space-y-5">
              <StatusBar
                label="Completed"
                value={completed}
                total={total}
                color="bg-emerald-500"
              />
              <StatusBar
                label="Active"
                value={active}
                total={total}
                color="bg-blue-600"
              />
              <StatusBar
                label="Late Return"
                value={lateReturns}
                total={total}
                color="bg-amber-500"
              />
              <StatusBar
                label="Rejected"
                value={rejected}
                total={total}
                color="bg-red-500"
              />
            </div>

            <div className="mt-7 rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Completion Rate</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {total ? Math.round((completed / total) * 100) : 0}%
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Completed outpasses out of total records
              </p>
            </div>
          </section>
        </div>

        {/* Hostel Summary */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-2">
              <Building2 size={19} className="text-blue-700" />
              <h2 className="font-bold text-slate-900">
                Hostel-wise Movement Summary
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Gate activity grouped by hostel
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Hostel</th>
                  <th className="px-5 py-4 font-semibold">Outpasses</th>
                  <th className="px-5 py-4 font-semibold">Check-Outs</th>
                  <th className="px-5 py-4 font-semibold">Check-Ins</th>
                  <th className="px-5 py-4 font-semibold">Late Returns</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {hostelSummary.map((item) => (
                  <tr key={item.name} className="hover:bg-slate-50">
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {item.name}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.total}
                    </td>
                    <td className="px-5 py-4 text-sm text-blue-700">
                      {item.checkout}
                    </td>
                    <td className="px-5 py-4 text-sm text-emerald-700">
                      {item.checkin}
                    </td>
                    <td className="px-5 py-4 text-sm text-amber-700">
                      {item.late}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Report Records */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Report Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Detailed records included in this report
              </p>
            </div>
            <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredData.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Check-Out</th>
                  <th className="px-5 py-4 font-semibold">Check-In</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredData.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 text-sm font-semibold text-blue-700">
                      {record.id}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {record.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.roll}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(record.date)}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.checkout || "—"}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.checkin || "—"}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[record.status]}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredData.length === 0 && (
              <EmptyState message="No records found for the selected filters." />
            )}
          </div>
        </section>

        {/* Note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            These reports currently use sample frontend data. Live analytics,
            accurate date-based reports and downloadable official reports
            will be connected to the backend database in the next development
            phase.
          </p>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={22} />
        </div>
        <TrendingUp size={17} className="text-slate-300" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function StatusBar({ label, value, total, color }) {
  const percentage = total ? (value / total) * 100 : 0;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">{label}</span>
        <span className="text-xs font-bold text-slate-800">
          {value} ({Math.round(percentage)}%)
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="px-5 py-12 text-center">
      <FileBarChart size={30} className="mx-auto text-slate-300" />
      <p className="mt-3 text-sm text-slate-500">{message}</p>
    </div>
  );
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
