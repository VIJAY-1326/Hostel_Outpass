
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  ArrowDownToLine,
  ArrowUpFromLine,
  Activity,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Eye,
  X,
  MapPin,
  ShieldCheck,
  Filter,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  UserRound,
  Building2,
  ClipboardCheck,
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
    security: "Ramesh Kumar",
    date: "2026-12-02",
    time: "08:15 AM",
    status: "Completed",
    outpassId: "OP-2026-001",
    expectedReturn: "06:00 PM",
    remarks: "QR verified successfully",
  },
  {
    id: "GT-2026-002",
    student: "Priya Sharma",
    rollNo: "22CSD014",
    hostel: "Girls Hostel A",
    type: "Exit",
    purpose: "Medical",
    gate: "Main Gate",
    security: "Suresh Rao",
    date: "2026-12-02",
    time: "09:30 AM",
    status: "Completed",
    outpassId: "OP-2026-002",
    expectedReturn: "01:00 PM",
    remarks: "Parent OTP verified",
  },
  {
    id: "GT-2026-003",
    student: "Rahul Reddy",
    rollNo: "23CSD021",
    hostel: "Boys Hostel B",
    type: "Entry",
    purpose: "Returned from Home",
    gate: "Main Gate",
    security: "Ramesh Kumar",
    date: "2026-12-02",
    time: "10:05 AM",
    status: "Completed",
    outpassId: "OP-2026-003",
    expectedReturn: "-",
    remarks: "Return recorded",
  },
  {
    id: "GT-2026-004",
    student: "Sneha Rao",
    rollNo: "22CSD032",
    hostel: "Girls Hostel B",
    type: "Exit",
    purpose: "Personal Work",
    gate: "East Gate",
    security: "Kiran Kumar",
    date: "2026-12-02",
    time: "11:20 AM",
    status: "Completed",
    outpassId: "OP-2026-004",
    expectedReturn: "04:00 PM",
    remarks: "QR verified successfully",
  },
  {
    id: "GT-2026-005",
    student: "Karthik Varma",
    rollNo: "23CSD009",
    hostel: "Boys Hostel A",
    type: "Entry",
    purpose: "Returned from College",
    gate: "Main Gate",
    security: "Suresh Rao",
    date: "2026-12-02",
    time: "12:10 PM",
    status: "Completed",
    outpassId: "OP-2026-005",
    expectedReturn: "-",
    remarks: "Entry confirmed",
  },
  {
    id: "GT-2026-006",
    student: "Meena Kumari",
    rollNo: "22CSD045",
    hostel: "Girls Hostel A",
    type: "Exit",
    purpose: "Family Function",
    gate: "Main Gate",
    security: "Kiran Kumar",
    date: "2026-12-02",
    time: "01:15 PM",
    status: "Pending",
    outpassId: "OP-2026-006",
    expectedReturn: "08:00 PM",
    remarks: "Awaiting final gate confirmation",
  },
  {
    id: "GT-2026-007",
    student: "Vamsi Krishna",
    rollNo: "23CSD018",
    hostel: "Boys Hostel B",
    type: "Entry",
    purpose: "Returned from Home",
    gate: "West Gate",
    security: "Ramesh Kumar",
    date: "2026-12-01",
    time: "07:45 PM",
    status: "Completed",
    outpassId: "OP-2026-007",
    expectedReturn: "-",
    remarks: "Return recorded",
  },
  {
    id: "GT-2026-008",
    student: "Ananya Das",
    rollNo: "22CSD052",
    hostel: "Girls Hostel B",
    type: "Exit",
    purpose: "Home Visit",
    gate: "East Gate",
    security: "Suresh Rao",
    date: "2026-12-01",
    time: "06:30 PM",
    status: "Flagged",
    outpassId: "OP-2026-008",
    expectedReturn: "09:00 PM",
    remarks: "Manual verification required",
  },
  {
    id: "GT-2026-009",
    student: "Sai Teja",
    rollNo: "23CSD027",
    hostel: "Boys Hostel A",
    type: "Entry",
    purpose: "Returned from Medical",
    gate: "Main Gate",
    security: "Kiran Kumar",
    date: "2026-11-30",
    time: "08:50 PM",
    status: "Completed",
    outpassId: "OP-2026-009",
    expectedReturn: "-",
    remarks: "Entry confirmed",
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

function MovementBadge({ type }) {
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
        <ArrowUpFromLine size={14} />
      ) : (
        <ArrowDownToLine size={14} />
      )}
      {type}
    </span>
  );
}

export default function GateTransactions() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [gateFilter, setGateFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(false);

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
        item.outpassId.toLowerCase().includes(term) ||
        item.security.toLowerCase().includes(term);

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;
      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesGate =
        gateFilter === "All" || item.gate === gateFilter;
      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "Today" && item.date === "2026-12-02") ||
        (dateFilter === "Yesterday" && item.date === "2026-12-01");

      return (
        matchesSearch &&
        matchesType &&
        matchesHostel &&
        matchesStatus &&
        matchesGate &&
        matchesDate
      );
    });
  }, [
    transactions,
    search,
    typeFilter,
    hostelFilter,
    statusFilter,
    gateFilter,
    dateFilter,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const changeFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setHostelFilter("All");
    setStatusFilter("All");
    setGateFilter("All");
    setDateFilter("All");
    setPage(1);
  };

  const openDetails = (item) => {
    setSelected(item);
    setModal(true);
  };

  const markCompleted = () => {
    if (!selected || selected.status !== "Pending") return;

    setTransactions((previous) =>
      previous.map((item) =>
        item.id === selected.id
          ? { ...item, status: "Completed", remarks: "Marked completed by admin" }
          : item
      )
    );

    setSelected((previous) =>
      previous
        ? {
            ...previous,
            status: "Completed",
            remarks: "Marked completed by admin",
          }
        : previous
    );
  };

  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Movement",
      "Purpose",
      "Gate",
      "Security Staff",
      "Date",
      "Time",
      "Status",
      "Outpass ID",
      "Expected Return",
      "Remarks",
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
      item.outpassId,
      item.expectedReturn,
      item.remarks,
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
    link.download = "hostel-gate-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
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
              <span className="font-medium text-blue-600">
                Gate Transactions
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Gate Transactions
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track student entry and exit activity across hostel gates.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <Download size={17} />
            Export Transactions
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Transactions"
            value={stats.total}
            note="All recorded gate movements"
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
            title="Flagged Transactions"
            value={stats.flagged}
            note="Require admin attention"
            icon={AlertTriangle}
            color="bg-red-50 text-red-600"
          />
        </div>

        {/* Movement Summary */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Gate Movement Overview
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Today's entry and exit distribution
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
                <span>Movement distribution</span>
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
              <h2 className="font-bold text-slate-900">Transaction Status</h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Current record status
            </p>

            <div className="mt-5 space-y-4">
              {[
                {
                  label: "Completed",
                  count: transactions.filter((t) => t.status === "Completed").length,
                  color: "bg-emerald-500",
                },
                {
                  label: "Pending",
                  count: transactions.filter((t) => t.status === "Pending").length,
                  color: "bg-amber-500",
                },
                {
                  label: "Flagged",
                  count: stats.flagged,
                  color: "bg-red-500",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <span className="text-sm font-bold text-slate-800">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{
                        width: `${
                          transactions.length
                            ? (item.count / transactions.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">
              Search & Filters
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                placeholder="Search student, ID, security..."
                className={`${inputClass} pl-9`}
              />
            </div>

            <select
              value={dateFilter}
              onChange={(e) => changeFilter(setDateFilter, e.target.value)}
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
              value={gateFilter}
              onChange={(e) => changeFilter(setGateFilter, e.target.value)}
              className={inputClass}
            >
              <option value="All">All Gates</option>
              <option value="Main Gate">Main Gate</option>
              <option value="East Gate">East Gate</option>
              <option value="West Gate">West Gate</option>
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
              className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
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
                Student movements recorded at hostel gates
              </p>
            </div>
            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {filtered.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Transaction ID</th>
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">Movement</th>
                  <th className="px-5 py-4 font-semibold">Hostel / Gate</th>
                  <th className="px-5 py-4 font-semibold">Security Staff</th>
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
                        {item.outpassId}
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
                      <MovementBadge type={item.type} />
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{item.hostel}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={12} />
                        {item.gate}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.security}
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
              <FileText className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No transactions found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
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
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <span className="px-2 text-sm font-semibold text-slate-700">
                  {currentPage} / {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Cards */}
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
                    <MovementBadge type={item.type} />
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
                  <p className="text-xs text-slate-400">Security Staff</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.security}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Date</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.date}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Time</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.time}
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
              <FileText className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No transactions found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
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

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={19} />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Gate transaction preview
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-700">
              This page uses sample transaction data. Marking a pending
              transaction as completed updates only local React state.
              Live QR scanning, gate device integration and database
              synchronization are not connected.
            </p>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {modal && selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Transaction Details
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {selected.id}
                </h2>
              </div>
              <button
                onClick={() => setModal(false)}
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
                  <MovementBadge type={selected.type} />
                  <StatusBadge status={selected.status} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["Outpass ID", selected.outpassId, ClipboardCheck],
                  ["Hostel", selected.hostel, Building2],
                  ["Purpose", selected.purpose, FileText],
                  ["Gate", selected.gate, MapPin],
                  ["Security Staff", selected.security, UserRound],
                  ["Date", selected.date, CalendarDays],
                  ["Time", selected.time, Clock],
                  ["Expected Return", selected.expectedReturn, Clock],
                ].map(([label, value, Icon]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 p-3.5"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Icon size={14} />
                      {label}
                    </div>
                    <p className="mt-1.5 break-words text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  Transaction Remarks
                </p>
                <p className="mt-1.5 text-sm text-slate-700">
                  {selected.remarks}
                </p>
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Close
                </button>

                {selected.status === "Pending" && (
                  <button
                    onClick={markCompleted}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <CheckCircle2 size={16} />
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
