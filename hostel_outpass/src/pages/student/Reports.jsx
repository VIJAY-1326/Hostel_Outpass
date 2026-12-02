
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  Clock3,
  XCircle,
  CalendarDays,
  Download,
  FileText,
  Filter,
  ArrowUpRight,
  Activity,
  Timer,
  ShieldCheck,
} from "lucide-react";

const reportData = [
  { id: "OP-2026-1042", date: "2026-12-02", month: "December", destination: "Visakhapatnam", reason: "Personal Work", status: "Approved", delay: 0 },
  { id: "OP-2026-1038", date: "2026-12-01", month: "December", destination: "Srikakulam", reason: "Medical Appointment", status: "Completed", delay: 0 },
  { id: "OP-2026-1025", date: "2026-11-28", month: "November", destination: "Palasa", reason: "Personal Work", status: "Completed", delay: 20 },
  { id: "OP-2026-1019", date: "2026-11-21", month: "November", destination: "Tekkali", reason: "Family Function", status: "Rejected", delay: 0 },
  { id: "OP-2026-1012", date: "2026-11-15", month: "November", destination: "Srikakulam", reason: "Personal Work", status: "Completed", delay: 0 },
  { id: "OP-2026-1008", date: "2026-10-26", month: "October", destination: "Visakhapatnam", reason: "Medical Appointment", status: "Completed", delay: 15 },
  { id: "OP-2026-1003", date: "2026-10-12", month: "October", destination: "Palasa", reason: "Personal Work", status: "Rejected", delay: 0 },
  { id: "OP-2026-0998", date: "2026-09-19", month: "September", destination: "Tekkali", reason: "Family Function", status: "Completed", delay: 0 },
  { id: "OP-2026-0991", date: "2026-09-05", month: "September", destination: "Srikakulam", reason: "Personal Work", status: "Completed", delay: 0 },
];

const months = ["All Months", "December", "November", "October", "September"];

function StatCard({ title, value, note, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{note}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Approved: "border-blue-100 bg-blue-50 text-blue-700",
    Completed: "border-green-100 bg-green-50 text-green-700",
    Rejected: "border-red-100 bg-red-50 text-red-700",
    Pending: "border-amber-100 bg-amber-50 text-amber-700",
  };

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${styles[status] || "border-slate-200 bg-slate-50 text-slate-600"}`}>
      {status}
    </span>
  );
}

function Bar({ label, value, total, color = "bg-[#123C78]" }) {
  const width = total > 0 ? Math.max((value / total) * 100, value > 0 ? 4 : 0) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="font-bold tabular-nums text-slate-800">{value}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function Reports() {
  const [selectedMonth, setSelectedMonth] = useState("All Months");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const filteredRecords = useMemo(() => {
    return reportData.filter((record) => {
      const monthMatch = selectedMonth === "All Months" || record.month === selectedMonth;
      const statusMatch = selectedStatus === "All Status" || record.status === selectedStatus;
      return monthMatch && statusMatch;
    });
  }, [selectedMonth, selectedStatus]);

  const total = filteredRecords.length;
  const approved = filteredRecords.filter((item) => ["Approved", "Completed"].includes(item.status)).length;
  const completed = filteredRecords.filter((item) => item.status === "Completed").length;
  const rejected = filteredRecords.filter((item) => item.status === "Rejected").length;
  const pending = filteredRecords.filter((item) => item.status === "Pending").length;
  const late = filteredRecords.filter((item) => item.delay > 0).length;
  const approvalRate = total ? Math.round((approved / total) * 100) : 0;

  const monthlyStats = months.slice(1).map((month) => ({
    month,
    count: reportData.filter((item) => item.month === month).length,
  }));

  const reasonStats = [
    { label: "Personal Work", color: "bg-[#123C78]" },
    { label: "Medical Appointment", color: "bg-teal-500" },
    { label: "Family Function", color: "bg-orange-400" },
  ].map((item) => ({
    ...item,
    value: filteredRecords.filter((record) => record.reason === item.label).length,
  }));

  const exportCSV = () => {
    const headers = ["Outpass ID", "Date", "Destination", "Reason", "Status", "Delay (minutes)"];
    const rows = filteredRecords.map((record) => [
      record.id,
      record.date,
      record.destination,
      record.reason,
      record.status,
      record.delay,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "student-outpass-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const exportSummary = () => {
    const content = [
      "STUDENT OUTPASS ACTIVITY REPORT",
      "Student: Vijay Sai",
      "Roll Number: 23A91A6201",
      `Selected Month: ${selectedMonth}`,
      "",
      `Total Requests: ${total}`,
      `Approved / Completed: ${approved}`,
      `Completed: ${completed}`,
      `Rejected: ${rejected}`,
      `Pending: ${pending}`,
      `Late Return Records: ${late}`,
      `Approval Rate: ${approvalRate}%`,
      "",
      "Note: Sample frontend report data.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "student-outpass-summary.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Link to="/student/dashboard" className="hover:text-[#123C78]">
                Student Portal
              </Link>
              <span>/</span>
              <span className="font-medium text-[#123C78]">Reports</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Outpass Reports
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              View your outpass activity, approval trends and return performance.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportSummary}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <FileText size={16} />
              Summary
            </button>
            <button
              onClick={exportCSV}
              className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Filters */}
        <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#123C78]">
              <Filter size={17} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Report Filters</p>
              <p className="text-xs text-slate-400">Choose a period and status.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#123C78]"
            >
              {months.map((month) => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#123C78]"
            >
              <option>All Status</option>
              <option>Approved</option>
              <option>Completed</option>
              <option>Rejected</option>
              <option>Pending</option>
            </select>
          </div>
        </section>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Requests"
            value={total}
            note="Requests in selected period"
            icon={FileText}
            color="bg-blue-50 text-blue-700"
          />
          <StatCard
            title="Approved / Completed"
            value={approved}
            note={`${approvalRate}% approval rate`}
            icon={CheckCircle2}
            color="bg-green-50 text-green-700"
          />
          <StatCard
            title="Rejected Requests"
            value={rejected}
            note="Requests not approved"
            icon={XCircle}
            color="bg-red-50 text-red-600"
          />
          <StatCard
            title="Late Return Records"
            value={late}
            note="Records with recorded delay"
            icon={Clock3}
            color="bg-orange-50 text-orange-600"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

          {/* Monthly Activity */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Monthly Outpass Activity</h2>
                <p className="mt-1 text-xs text-slate-400">Request distribution across months</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
                <BarChart3 size={19} />
              </div>
            </div>

            <div className="mt-7 space-y-5">
              {monthlyStats.map((item) => (
                <Bar
                  key={item.month}
                  label={item.month}
                  value={item.count}
                  total={Math.max(...monthlyStats.map((entry) => entry.count), 1)}
                  color="bg-[#123C78]"
                />
              ))}
            </div>

            <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-400">
              Monthly chart shows the sample dataset and is not affected by the status filter.
            </p>
          </section>

          {/* Status Breakdown */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Request Status Breakdown</h2>
                <p className="mt-1 text-xs text-slate-400">Based on current filters</p>
              </div>
              <div className="rounded-lg bg-green-50 p-2 text-green-700">
                <Activity size={19} />
              </div>
            </div>

            <div className="mt-7 space-y-5">
              <Bar label="Approved / Completed" value={approved} total={total} color="bg-green-500" />
              <Bar label="Rejected" value={rejected} total={total} color="bg-red-500" />
              <Bar label="Pending" value={pending} total={total} color="bg-amber-500" />
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Completion Rate</p>
                <p className="mt-1 text-xl font-bold text-slate-800">
                  {total ? Math.round((completed / total) * 100) : 0}%
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Approval Rate</p>
                <p className="mt-1 text-xl font-bold text-slate-800">{approvalRate}%</p>
              </div>
            </div>
          </section>

          {/* Reason Analysis */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Outpass Reasons</h2>
                <p className="mt-1 text-xs text-slate-400">Requests grouped by reason</p>
              </div>
              <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
                <CalendarDays size={19} />
              </div>
            </div>

            <div className="mt-7 space-y-5">
              {reasonStats.map((item) => (
                <Bar
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  total={Math.max(total, 1)}
                  color={item.color}
                />
              ))}
            </div>
          </section>

          {/* Return Performance */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Return Performance</h2>
                <p className="mt-1 text-xs text-slate-400">Based on recorded return delays</p>
              </div>
              <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                <Timer size={19} />
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-green-100 bg-green-50 p-4">
                <CheckCircle2 size={20} className="text-green-600" />
                <p className="mt-3 text-xs text-green-700">No Recorded Delay</p>
                <p className="mt-1 text-2xl font-bold text-green-800">
                  {filteredRecords.filter((item) => item.status === "Completed" && item.delay === 0).length}
                </p>
              </div>
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                <Clock3 size={20} className="text-orange-600" />
                <p className="mt-3 text-xs text-orange-700">Delayed Returns</p>
                <p className="mt-1 text-2xl font-bold text-orange-800">{late}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs leading-5 text-slate-500">
                Return performance is calculated from the delay values recorded in this sample report. Actual timing must come from verified gate check-in records.
              </p>
            </div>
          </section>
        </div>

        {/* Report Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Outpass Activity Details</h2>
              <p className="mt-1 text-xs text-slate-400">Detailed report for the selected filters.</p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#123C78]">
              {filteredRecords.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Outpass ID</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Reason</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Delay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="transition hover:bg-slate-50/70">
                    <td className="px-5 py-4 text-sm font-semibold text-[#123C78]">{record.id}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{record.date}</td>
                    <td className="px-5 py-4 text-sm text-slate-700">{record.destination}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{record.reason}</td>
                    <td className="px-5 py-4"><StatusBadge status={record.status} /></td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-600">
                      {record.delay ? `${record.delay} min` : "—"}
                    </td>
                  </tr>
                ))}
                {filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-5 py-12 text-center text-sm text-slate-400">
                      No report records found for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer Note */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#123C78]" />
          <div>
            <h3 className="text-sm font-bold text-[#123C78]">Report Information</h3>
            <p className="mt-1 text-xs leading-5 text-blue-800">
              This page currently uses sample frontend records. Once the backend is connected, reports will be generated from the logged-in student's verified outpass requests and gate transactions.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Reports;
