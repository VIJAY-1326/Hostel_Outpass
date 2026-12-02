
import React, { useMemo, useState } from "react";
import {
  Download,
  CalendarDays,
  Users,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Building2,
  Activity,
  ArrowUpRight,
  RefreshCw,
  BarChart3,
  Filter,
  AlertCircle,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", total: 120, approved: 95, rejected: 15 },
  { month: "Feb", total: 145, approved: 115, rejected: 18 },
  { month: "Mar", total: 180, approved: 145, rejected: 20 },
  { month: "Apr", total: 155, approved: 125, rejected: 16 },
  { month: "May", total: 210, approved: 170, rejected: 25 },
  { month: "Jun", total: 190, approved: 150, rejected: 22 },
  { month: "Jul", total: 240, approved: 195, rejected: 28 },
  { month: "Aug", total: 225, approved: 180, rejected: 24 },
  { month: "Sep", total: 280, approved: 225, rejected: 32 },
  { month: "Oct", total: 260, approved: 210, rejected: 30 },
  { month: "Nov", total: 310, approved: 255, rejected: 35 },
  { month: "Dec", total: 290, approved: 235, rejected: 32 },
];

const hostelData = [
  { name: "Boys Hostel", total: 1250, approved: 1050, rejected: 120 },
  { name: "Girls Hostel", total: 980, approved: 820, rejected: 95 },
];

const recentReports = [
  {
    id: "RPT-001",
    title: "Monthly Outpass Report",
    category: "Outpass",
    date: "01 Dec 2026",
    generatedBy: "Super Admin",
    status: "Completed",
  },
  {
    id: "RPT-002",
    title: "Hostel Occupancy Report",
    category: "Hostel",
    date: "30 Nov 2026",
    generatedBy: "Hostel Admin",
    status: "Completed",
  },
  {
    id: "RPT-003",
    title: "Gate Transaction Report",
    category: "Gate",
    date: "29 Nov 2026",
    generatedBy: "Super Admin",
    status: "Completed",
  },
  {
    id: "RPT-004",
    title: "Late Return Report",
    category: "Late Returns",
    date: "28 Nov 2026",
    generatedBy: "Hostel Admin",
    status: "Completed",
  },
  {
    id: "RPT-005",
    title: "Student Activity Report",
    category: "Students",
    date: "27 Nov 2026",
    generatedBy: "Super Admin",
    status: "Completed",
  },
];

const statusData = [
  { label: "Approved", value: 72, color: "bg-emerald-500" },
  { label: "Pending", value: 15, color: "bg-amber-400" },
  { label: "Rejected", value: 8, color: "bg-red-500" },
  { label: "Completed", value: 5, color: "bg-blue-500" },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-[#123C78] focus:ring-4 focus:ring-blue-100";

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>
          <p className="mt-2 text-xs font-semibold text-emerald-600">
            {change}
            <span className="ml-1 font-normal text-slate-400">
              vs previous period
            </span>
          </p>
        </div>

        <div
          className={`shrink-0 rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, description, icon: Icon }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div>
        <h2 className="font-bold text-slate-800">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>

      {Icon && (
        <div className="shrink-0 rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
          <Icon size={20} />
        </div>
      )}
    </div>
  );
}

function ReportStatusBadge({ status }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
      <CheckCircle size={13} />
      {status}
    </span>
  );
}

function TransactionCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          {item.label}
        </p>
        <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
          <Icon size={18} />
        </div>
      </div>

      <h3 className="mt-3 text-2xl font-bold text-slate-800">
        {item.value}
      </h3>
    </div>
  );
}

function ReportCard({ report }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#123C78]">{report.id}</p>
          <h3 className="mt-1 break-words text-sm font-semibold text-slate-800">
            {report.title}
          </h3>
        </div>

        <ReportStatusBadge status={report.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
        <div>
          <p className="text-xs text-slate-400">Category</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {report.category}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Generated Date</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {report.date}
          </p>
        </div>

        <div className="col-span-2">
          <p className="text-xs text-slate-400">Generated By</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {report.generatedBy}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  const [period, setPeriod] = useState("This Year");
  const [hostel, setHostel] = useState("All Hostels");
  const [category, setCategory] = useState("All Reports");

  const filteredReports = useMemo(() => {
    return recentReports.filter((report) => {
      return category === "All Reports" || report.category === category;
    });
  }, [category]);

  const stats = [
    {
      title: "Total Students",
      value: "2,450",
      change: "+8.5%",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Outpasses",
      value: "2,230",
      change: "+12.4%",
      icon: FileText,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Approved Outpasses",
      value: "1,870",
      change: "+9.2%",
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Rejected Outpasses",
      value: "210",
      change: "-3.5%",
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
  ];

  const transactionStats = [
    { label: "Total Check-Outs", value: "1,920", icon: ArrowUpRight },
    { label: "Total Check-Ins", value: "1,760", icon: TrendingUp },
    { label: "Pending Returns", value: "160", icon: Clock },
    { label: "Late Returns", value: "85", icon: Activity },
  ];

  const resetFilters = () => {
    setPeriod("This Year");
    setHostel("All Hostels");
    setCategory("All Reports");
  };

  const exportCSV = () => {
    if (filteredReports.length === 0) {
      alert("No reports available to export.");
      return;
    }

    const headers = [
      "Report ID",
      "Report Title",
      "Category",
      "Generated Date",
      "Generated By",
      "Status",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredReports.map((report) => [
      report.id,
      report.title,
      report.category,
      report.date,
      report.generatedBy,
      report.status,
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hostel-reports.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportAnalyticsCSV = () => {
    const headers = ["Month", "Total", "Approved", "Rejected"];

    const rows = monthlyData.map((item) => [
      item.month,
      item.total,
      item.approved,
      item.rejected,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "outpass-analytics.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const selectedHostels = hostelData.filter(
    (item) => hostel === "All Hostels" || item.name === hostel
  );

  return (
    <div className="reports-page min-h-full w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <BarChart3 size={16} className="text-[#123C78]" />
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">Reports & Analytics</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
              Reports & Analytics
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Monitor hostel operations and analyze outpass performance.
            </p>
          </div>

          <button
            onClick={exportAnalyticsCSV}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2e5e] hover:shadow-lg sm:w-auto"
          >
            <Download size={18} />
            Export Analytics
          </button>
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4 text-blue-800">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold">Demo Analytics</p>
            <p className="mt-1 text-xs leading-5 text-blue-700 sm:text-sm">
              Sample statistics are displayed for UI demonstration. Connect
              your backend to show actual institutional reports and live
              analytics.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
              <Filter size={17} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Report Filters
              </h2>
              <p className="text-xs text-slate-400">
                Select a period, hostel and report category
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Report Period
              </label>

              <div className="relative">
                <CalendarDays
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className={`${inputClass} pl-9`}
                >
                  <option>This Year</option>
                  <option>This Month</option>
                  <option>Last 30 Days</option>
                  <option>Last 7 Days</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Hostel
              </label>

              <div className="relative">
                <Building2
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={hostel}
                  onChange={(e) => setHostel(e.target.value)}
                  className={`${inputClass} pl-9`}
                >
                  <option>All Hostels</option>
                  <option>Boys Hostel</option>
                  <option>Girls Hostel</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Report Category
              </label>

              <div className="relative">
                <FileText
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`${inputClass} pl-9`}
                >
                  <option>All Reports</option>
                  <option>Outpass</option>
                  <option>Hostel</option>
                  <option>Gate</option>
                  <option>Late Returns</option>
                  <option>Students</option>
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
              >
                <RefreshCw size={16} />
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* KPI Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Monthly Outpass Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                Monthly Outpass Trends
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Monthly outpass requests and approval activity
              </p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <span className="flex items-center gap-2 text-xs text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-[#123C78]" />
                Total
              </span>

              <span className="flex items-center gap-2 text-xs text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Approved
              </span>

              <span className="flex items-center gap-2 text-xs text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                Rejected
              </span>
            </div>
          </div>

          {/* Chart scrolls horizontally on small screens */}
          <div className="overflow-x-auto pb-2">
            <div className="flex h-64 min-w-[650px] items-end gap-3 border-b border-slate-200 sm:gap-4 lg:gap-5">
              {monthlyData.map((item) => (
                <div
                  key={item.month}
                  className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-52 w-full items-end justify-center gap-1">
                    <div
                      title={`Total: ${item.total}`}
                      style={{ height: `${(item.total / 350) * 100}%` }}
                      className="chart-bar w-3 rounded-t-md bg-[#123C78] transition-all duration-300 group-hover:brightness-110 sm:w-4"
                    />

                    <div
                      title={`Approved: ${item.approved}`}
                      style={{ height: `${(item.approved / 350) * 100}%` }}
                      className="chart-bar w-3 rounded-t-md bg-emerald-500 transition-all duration-300 group-hover:brightness-110 sm:w-4"
                    />

                    <div
                      title={`Rejected: ${item.rejected}`}
                      style={{ height: `${(item.rejected / 350) * 100}%` }}
                      className="chart-bar w-3 rounded-t-md bg-red-400 transition-all duration-300 group-hover:brightness-110 sm:w-4"
                    />
                  </div>

                  <span className="pb-2 text-xs font-medium text-slate-500">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Sample monthly values · Hover over bars to view individual values.
          </p>
        </div>

        {/* Hostel and Status Analysis */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

          {/* Hostel Comparison */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
            <SectionHeader
              title="Hostel-wise Outpasses"
              description="Comparison between hostel blocks"
              icon={Building2}
            />

            <div className="space-y-7">
              {selectedHostels.map((item) => {
                const other =
                  item.total - item.approved - item.rejected;

                return (
                  <div key={item.name}>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-700">
                        {item.name}
                      </span>

                      <span className="text-sm font-bold text-slate-800">
                        {item.total.toLocaleString("en-IN")}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          total
                        </span>
                      </span>
                    </div>

                    <div className="flex h-3.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        title={`Approved: ${item.approved}`}
                        style={{
                          width: `${(item.approved / item.total) * 100}%`,
                        }}
                        className="bg-emerald-500 transition-all duration-500"
                      />

                      <div
                        title={`Rejected: ${item.rejected}`}
                        style={{
                          width: `${(item.rejected / item.total) * 100}%`,
                        }}
                        className="bg-red-400 transition-all duration-500"
                      />

                      <div
                        title={`Other: ${other}`}
                        style={{
                          width: `${(other / item.total) * 100}%`,
                        }}
                        className="bg-amber-300 transition-all duration-500"
                      />
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Approved: {item.approved}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        Rejected: {item.rejected}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-amber-300" />
                        Other: {other}
                      </span>
                    </div>
                  </div>
                );
              })}

              {selectedHostels.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-400">
                  No hostel data available.
                </p>
              )}
            </div>
          </div>

          {/* Status Distribution */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
            <SectionHeader
              title="Outpass Status Distribution"
              description="Overall request status percentage"
              icon={Activity}
            />

            <div className="space-y-6">
              {statusData.map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-600">
                      {item.label}
                    </span>

                    <span className="text-sm font-bold text-slate-800">
                      {item.value}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-500">
                  Total distribution
                </p>
                <p className="text-sm font-bold text-slate-800">100%</p>
              </div>
              <div className="mt-2 flex h-2 overflow-hidden rounded-full">
                {statusData.map((item) => (
                  <div
                    key={item.label}
                    className={item.color}
                    style={{ width: `${item.value}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gate Transaction Overview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:p-6">
          <SectionHeader
            title="Gate Transaction Overview"
            description="Student movement and return summary"
            icon={Activity}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {transactionStats.map((item) => (
              <TransactionCard key={item.label} item={item} />
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:p-5">
            <div>
              <h2 className="font-bold text-slate-800">
                Recent Generated Reports
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Previously generated system reports
              </p>
            </div>

            <button
              onClick={exportCSV}
              disabled={filteredReports.length === 0}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <Download size={16} />
              Export Report List
            </button>
          </div>

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-3 p-3 lg:hidden sm:p-4">
            {filteredReports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}

            {filteredReports.length === 0 && (
              <div className="py-10 text-center">
                <FileText
                  size={35}
                  className="mx-auto text-slate-300"
                />
                <p className="mt-3 font-semibold text-slate-600">
                  No reports found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try selecting another report category.
                </p>
              </div>
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4 font-semibold">Report ID</th>
                  <th className="px-5 py-4 font-semibold">Report Name</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Generated Date</th>
                  <th className="px-5 py-4 font-semibold">Generated By</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredReports.map((report) => (
                  <tr
                    key={report.id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4 text-sm font-bold text-[#123C78]">
                      {report.id}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {report.title}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                        {report.category}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {report.date}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {report.generatedBy}
                    </td>

                    <td className="px-5 py-4">
                      <ReportStatusBadge status={report.status} />
                    </td>
                  </tr>
                ))}

                {filteredReports.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center">
                      <FileText
                        size={35}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 font-semibold text-slate-600">
                        No reports found for this category.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 sm:px-5">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredReports.length}
              </span>{" "}
              report(s)
            </p>

            <p className="text-xs text-slate-400">
              Category: {category}
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs leading-5 text-slate-400">
          Hostel Outpass Management System · Reports & Analytics
        </p>
      </div>

      {/* Local Animations and Responsive Styles */}
      <style>{`
        .reports-page {
          animation: reportsPageEnter 0.35s ease-out;
        }

        .chart-bar {
          transform-origin: bottom;
          animation: chartBarEnter 0.7s ease-out both;
        }

        .chart-bar:nth-child(2) {
          animation-delay: 0.08s;
        }

        .chart-bar:nth-child(3) {
          animation-delay: 0.16s;
        }

        @keyframes reportsPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes chartBarEnter {
          from {
            transform: scaleY(0.15);
            opacity: 0.5;
          }
          to {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @media (max-width: 640px) {
          .reports-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .reports-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .reports-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reports-page,
          .chart-bar {
            animation: none !important;
          }

          .reports-page *,
          .reports-page *::before,
          .reports-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
