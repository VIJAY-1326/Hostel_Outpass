
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Filter,
  ArrowDownToLine,
  ArrowUpFromLine,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  CalendarDays,
  MapPin,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  FileBarChart,
  ShieldCheck,
  Activity,
  RefreshCw,
} from "lucide-react";

const initialTransactions = [
  {
    id: "GT-2026-001",
    student: "Arjun Kumar",
    rollNo: "22CSD001",
    hostel: "Boys Hostel A",
    type: "Exit",
    purpose: "Home Visit",
    gate: "Main Gate",
    security: "Ramesh",
    date: "2026-12-02",
    time: "08:15 AM",
    status: "Completed",
    expectedReturn: "06:00 PM",
  },
  {
    id: "GT-2026-002",
    student: "Priya Sharma",
    rollNo: "22CSD014",
    hostel: "Girls Hostel A",
    type: "Exit",
    purpose: "Medical",
    gate: "Main Gate",
    security: "Suresh",
    date: "2026-12-02",
    time: "09:30 AM",
    status: "Completed",
    expectedReturn: "01:00 PM",
  },
  {
    id: "GT-2026-003",
    student: "Rahul Reddy",
    rollNo: "23CSD021",
    hostel: "Boys Hostel B",
    type: "Entry",
    purpose: "Returned from Home",
    gate: "Main Gate",
    security: "Ramesh",
    date: "2026-12-02",
    time: "10:05 AM",
    status: "Completed",
    expectedReturn: "-",
  },
  {
    id: "GT-2026-004",
    student: "Sneha Rao",
    rollNo: "22CSD032",
    hostel: "Girls Hostel B",
    type: "Exit",
    purpose: "Personal Work",
    gate: "East Gate",
    security: "Kiran",
    date: "2026-12-02",
    time: "11:20 AM",
    status: "Completed",
    expectedReturn: "04:00 PM",
  },
  {
    id: "GT-2026-005",
    student: "Karthik Varma",
    rollNo: "23CSD009",
    hostel: "Boys Hostel A",
    type: "Entry",
    purpose: "Returned from College",
    gate: "Main Gate",
    security: "Suresh",
    date: "2026-12-02",
    time: "12:10 PM",
    status: "Completed",
    expectedReturn: "-",
  },
  {
    id: "GT-2026-006",
    student: "Meena Kumari",
    rollNo: "22CSD045",
    hostel: "Girls Hostel A",
    type: "Exit",
    purpose: "Family Function",
    gate: "Main Gate",
    security: "Kiran",
    date: "2026-12-02",
    time: "01:15 PM",
    status: "Pending",
    expectedReturn: "08:00 PM",
  },
  {
    id: "GT-2026-007",
    student: "Vamsi Krishna",
    rollNo: "23CSD018",
    hostel: "Boys Hostel B",
    type: "Entry",
    purpose: "Returned from Home",
    gate: "West Gate",
    security: "Ramesh",
    date: "2026-12-01",
    time: "07:45 PM",
    status: "Completed",
    expectedReturn: "-",
  },
  {
    id: "GT-2026-008",
    student: "Ananya Das",
    rollNo: "22CSD052",
    hostel: "Girls Hostel B",
    type: "Exit",
    purpose: "Home Visit",
    gate: "East Gate",
    security: "Suresh",
    date: "2026-12-01",
    time: "06:30 PM",
    status: "Flagged",
    expectedReturn: "09:00 PM",
  },
  {
    id: "GT-2026-009",
    student: "Sai Teja",
    rollNo: "23CSD027",
    hostel: "Boys Hostel A",
    type: "Entry",
    purpose: "Returned from Medical",
    gate: "Main Gate",
    security: "Kiran",
    date: "2026-11-30",
    time: "08:50 PM",
    status: "Completed",
    expectedReturn: "-",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function StatCard({ title, value, note, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{note}</p>
        </div>
        <div className={`rounded-xl p-3 ${color} transition group-hover:scale-110`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Flagged: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function TypeBadge({ type }) {
  const isExit = type === "Exit";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
        isExit
          ? "bg-orange-50 text-orange-700"
          : "bg-blue-50 text-blue-700"
      }`}
    >
      {isExit ? (
        <ArrowUpFromLine size={13} />
      ) : (
        <ArrowDownToLine size={13} />
      )}
      {type}
    </span>
  );
}

export default function GateReports() {
  const [transactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const pageSize = 5;

  const stats = useMemo(() => {
    const today = transactions.filter(
      (item) => item.date === "2026-12-02"
    );

    return {
      total: transactions.length,
      exits: today.filter((item) => item.type === "Exit").length,
      entries: today.filter((item) => item.type === "Entry").length,
      flagged: transactions.filter((item) => item.status === "Flagged").length,
    };
  }, [transactions]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return transactions.filter((item) => {
      const matchesSearch =
        !term ||
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.security.toLowerCase().includes(term);

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "Today" && item.date === "2026-12-02") ||
        (dateFilter === "Yesterday" && item.date === "2026-12-01");

      return (
        matchesSearch &&
        matchesType &&
        matchesHostel &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [
    transactions,
    search,
    typeFilter,
    hostelFilter,
    statusFilter,
    dateFilter,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Type",
      "Purpose",
      "Gate",
      "Security",
      "Date",
      "Time",
      "Status",
      "Expected Return",
    ];

    const rows = filtered.map((item) => [
      item.id,
      item.student,
      item.rollNo,
      item.hostel,
      item.type,
      item.purpose,
      item.gate,
      item.security,
      item.date,
      item.time,
      item.status,
      item.expectedReturn,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hostel-gate-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setHostelFilter("All");
    setStatusFilter("All");
    setDateFilter("All");
    setPage(1);
  };

  const changeFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const openDetails = (item) => {
    setSelected(item);
    setShowDetails(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Hostel Admin</span>
              <span>/</span>
              <span className="font-medium text-blue-600">Gate & Reports</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Gate & Reports
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Monitor student gate movements and review entry and exit activity.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <Download size={17} />
            Export Report
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Transactions"
            value={stats.total}
            note="All recorded movements"
            icon={Activity}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Today's Exits"
            value={stats.exits}
            note="Students leaving hostel"
            icon={ArrowUpFromLine}
            color="bg-orange-50 text-orange-600"
          />
          <StatCard
            title="Today's Entries"
            value={stats.entries}
            note="Students entering hostel"
            icon={ArrowDownToLine}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Flagged Records"
            value={stats.flagged}
            note="Require attention"
            icon={AlertTriangle}
            color="bg-red-50 text-red-600"
          />
        </div>

        {/* Movement Overview */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Today's Gate Movement
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Entry and exit transaction summary
                </p>
              </div>
              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                02 Dec 2026
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-orange-100 bg-orange-50/70 p-4">
                <div className="flex items-center gap-2 text-orange-700">
                  <ArrowUpFromLine size={18} />
                  <span className="text-sm font-semibold">Exit Movements</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-orange-800">
                  {stats.exits}
                </p>
                <p className="mt-1 text-xs text-orange-700/70">
                  Recorded departures
                </p>
              </div>

              <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-emerald-700">
                  <ArrowDownToLine size={18} />
                  <span className="text-sm font-semibold">Entry Movements</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-emerald-800">
                  {stats.entries}
                </p>
                <p className="mt-1 text-xs text-emerald-700/70">
                  Recorded arrivals
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex justify-between text-xs text-slate-500">
                <span>Exit / Entry distribution</span>
                <span>{stats.exits + stats.entries} movements</span>
              </div>
              <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="bg-orange-500 transition-all"
                  style={{
                    width: `${
                      stats.exits + stats.entries
                        ? (stats.exits / (stats.exits + stats.entries)) * 100
                        : 0
                    }%`,
                  }}
                />
                <div
                  className="bg-emerald-500 transition-all"
                  style={{
                    width: `${
                      stats.exits + stats.entries
                        ? (stats.entries / (stats.exits + stats.entries)) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  Exit
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Entry
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-blue-600" size={20} />
              <h2 className="font-bold text-slate-900">Gate Monitoring</h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Transaction status overview
            </p>

            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  Completed
                </div>
                <span className="font-bold text-slate-800">
                  {transactions.filter((t) => t.status === "Completed").length}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{
                    width: `${
                      (transactions.filter((t) => t.status === "Completed")
                        .length /
                        transactions.length) *
                      100
                    }%`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock size={17} className="text-amber-500" />
                  Pending
                </div>
                <span className="font-bold text-slate-800">
                  {transactions.filter((t) => t.status === "Pending").length}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{
                    width: `${
                      (transactions.filter((t) => t.status === "Pending")
                        .length /
                        transactions.length) *
                      100
                    }%`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <AlertTriangle size={17} className="text-red-500" />
                  Flagged
                </div>
                <span className="font-bold text-slate-800">
                  {stats.flagged}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-red-500"
                  style={{
                    width: `${
                      (stats.flagged / transactions.length) * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">
              Transaction Filters
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search student / ID"
                className={`${inputClass} pl-9`}
              />
            </div>

            <select
              value={dateFilter}
              onChange={(e) => {
                changeFilter(setDateFilter, e.target.value);
              }}
              className={inputClass}
            >
              <option value="All">All Dates</option>
              <option value="Today">Today</option>
              <option value="Yesterday">Yesterday</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => changeFilter(setTypeFilter, e.target.value)}
              className={inputClass}
            >
              <option value="All">All Movements</option>
              <option value="Exit">Exit</option>
              <option value="Entry">Entry</option>
            </select>

            <select
              value={hostelFilter}
              onChange={(e) => changeFilter(setHostelFilter, e.target.value)}
              className={inputClass}
            >
              <option value="All">All Hostels</option>
              <option value="Boys Hostel A">Boys Hostel A</option>
              <option value="Boys Hostel B">Boys Hostel B</option>
              <option value="Girls Hostel A">Girls Hostel A</option>
              <option value="Girls Hostel B">Girls Hostel B</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => changeFilter(setStatusFilter, e.target.value)}
              className={inputClass}
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Flagged">Flagged</option>
            </select>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {filtered.length} transaction records found
            </p>
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800"
            >
              Clear filters
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">
                Gate Transaction Records
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Complete student entry and exit history
              </p>
            </div>
            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {filtered.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Transaction</th>
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">Movement</th>
                  <th className="px-5 py-4 font-semibold">Hostel / Gate</th>
                  <th className="px-5 py-4 font-semibold">Date & Time</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.purpose}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.rollNo}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <TypeBadge type={item.type} />
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{item.hostel}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={12} />
                        {item.gate}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{item.date}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.time}</p>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => openDetails(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                      >
                        <Eye size={15} />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="px-5 py-14 text-center">
              <FileBarChart
                className="mx-auto text-slate-300"
                size={38}
              />
              <p className="mt-3 font-semibold text-slate-700">
                No transactions found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing the selected filters.
              </p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
              <p className="text-xs text-slate-500">
                Showing {(currentPage - 1) * pageSize + 1}–
                {Math.min(currentPage * pageSize, filtered.length)} of{" "}
                {filtered.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <span className="px-2 text-sm font-semibold text-slate-700">
                  {currentPage} / {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Transaction Cards */}
        <div className="space-y-3 lg:hidden">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Transaction Records</h2>
            <span className="text-xs text-slate-500">
              {filtered.length} Records
            </span>
          </div>

          {paginated.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-blue-600">
                    {item.id}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">
                    {item.student}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {item.rollNo}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                <div>
                  <p className="text-xs text-slate-400">Movement</p>
                  <div className="mt-1">
                    <TypeBadge type={item.type} />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Hostel</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.hostel}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Gate</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.gate}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Date & Time</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.date} · {item.time}
                  </p>
                </div>
              </div>

              <button
                onClick={() => openDetails(item)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-50 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <Eye size={15} />
                View Transaction Details
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
              <FileBarChart className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No transactions found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing the selected filters.
              </p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs text-slate-500">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={19} />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Gate report preview
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-700">
              This page displays sample gate transactions. The date summary
              uses the sample date 02 Dec 2026. Live gate-device integration,
              real-time reporting and database storage are not connected.
            </p>
          </div>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {showDetails && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Gate Transaction
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {selected.id}
                </h2>
              </div>
              <button
                onClick={() => setShowDetails(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
                <div>
                  <p className="text-xs text-slate-400">Student</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {selected.student}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selected.rollNo}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <TypeBadge type={selected.type} />
                  <StatusBadge status={selected.status} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ["Hostel", selected.hostel],
                  ["Purpose", selected.purpose],
                  ["Gate", selected.gate],
                  ["Security Staff", selected.security],
                  ["Date", selected.date],
                  ["Time", selected.time],
                  ["Expected Return", selected.expectedReturn],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 p-3.5"
                  >
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1.5 text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setShowDetails(false)}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
