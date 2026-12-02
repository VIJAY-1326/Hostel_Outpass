
import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Search,
  Download,
  Eye,
  X,
  Clock,
  CalendarDays,
  UserRound,
  ShieldCheck,
  Building2,
  MapPin,
  QrCode,
  ClipboardList,
  CheckCircle2,
  DoorOpen,
  RotateCcw,
  Activity,
  AlertTriangle,
} from "lucide-react";

const initialTransactions = [
  {
    id: "GT-2026-001",
    outpassId: "OP-2026-101",
    qrReference: "QR-2026-101",
    student: "Rahul Kumar",
    rollNo: "23CSD012",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-102",
    movement: "Check-In",
    transactionTime: "2026-12-02T08:45:00",
    gate: "Main Gate",
    securityName: "Ramesh Naidu",
    securityId: "SEC-001",
    verification: "QR Scan",
    remarks: "Student returned to hostel.",
  },
  {
    id: "GT-2026-002",
    outpassId: "OP-2026-102",
    qrReference: "QR-2026-102",
    student: "Arjun Reddy",
    rollNo: "22CSD025",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-201",
    movement: "Check-Out",
    transactionTime: "2026-12-02T09:10:00",
    gate: "Main Gate",
    securityName: "Suresh Kumar",
    securityId: "SEC-002",
    verification: "QR Scan",
    remarks: "Approved outpass verified.",
  },
  {
    id: "GT-2026-003",
    outpassId: "OP-2026-103",
    qrReference: "QR-2026-103",
    student: "Sandeep Kumar",
    rollNo: "23CSD032",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-108",
    movement: "Check-Out",
    transactionTime: "2026-12-02T10:20:00",
    gate: "Main Gate",
    securityName: "Ramesh Naidu",
    securityId: "SEC-001",
    verification: "QR Scan",
    remarks: "Student exited for approved personal work.",
  },
  {
    id: "GT-2026-004",
    outpassId: "OP-2026-104",
    qrReference: "QR-2026-104",
    student: "Kiran Kumar",
    rollNo: "22CSD041",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-205",
    movement: "Check-In",
    transactionTime: "2026-12-02T11:05:00",
    gate: "Main Gate",
    securityName: "Suresh Kumar",
    securityId: "SEC-002",
    verification: "QR Scan",
    remarks: "Student entry recorded.",
  },
  {
    id: "GT-2026-005",
    outpassId: "OP-2026-105",
    qrReference: "QR-2026-105",
    student: "Naveen Reddy",
    rollNo: "23CSD058",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-205",
    movement: "Check-Out",
    transactionTime: "2026-12-02T12:15:00",
    gate: "Main Gate",
    securityName: "Ramesh Naidu",
    securityId: "SEC-001",
    verification: "QR Scan",
    remarks: "Approved outpass verified at exit.",
  },
  {
    id: "GT-2026-006",
    outpassId: "OP-2026-106",
    qrReference: "QR-2026-106",
    student: "Rohit Sharma",
    rollNo: "23CSD062",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-212",
    movement: "Check-In",
    transactionTime: "2026-12-01T20:00:00",
    gate: "Main Gate",
    securityName: "Ravi Kumar",
    securityId: "SEC-003",
    verification: "QR Scan",
    remarks: "Student returned and entry was recorded.",
  },
];

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function MovementBadge({ movement }) {
  const isEntry = movement === "Check-In";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
        isEntry
          ? "bg-emerald-50 text-emerald-700"
          : "bg-orange-50 text-orange-700"
      }`}
    >
      {isEntry ? (
        <ArrowDownToLine size={12} />
      ) : (
        <ArrowUpFromLine size={12} />
      )}
      {movement}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-[10px] text-slate-400">{subtitle}</p>
        </div>

        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function DetailSection({ icon: Icon, title, items }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Icon size={16} className="text-[#416FB5]" />
        <h3 className="text-xs font-bold text-slate-800">{title}</h3>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map(([label, value]) => (
          <div key={label}>
            <p className="text-[10px] text-slate-400">{label}</p>
            <p className="mt-1 break-words text-xs font-semibold text-slate-700">
              {value || "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function exportCSV(records) {
  const headers = [
    "Transaction ID",
    "Outpass ID",
    "QR Reference",
    "Student",
    "Roll Number",
    "Hostel",
    "Room",
    "Movement",
    "Transaction Date",
    "Transaction Time",
    "Gate",
    "Security Staff",
    "Security ID",
    "Verification",
    "Remarks",
  ];

  const rows = records.map((item) => [
    item.id,
    item.outpassId,
    item.qrReference,
    item.student,
    item.rollNo,
    item.hostel,
    item.room,
    item.movement,
    formatDate(item.transactionTime),
    formatTime(item.transactionTime),
    item.gate,
    item.securityName,
    item.securityId,
    item.verification,
    item.remarks,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "caretaker-gate-transactions.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function CaretakerGateTransactions() {
  const [transactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [movementFilter, setMovementFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.outpassId.toLowerCase().includes(term) ||
        item.qrReference.toLowerCase().includes(term) ||
        item.securityName.toLowerCase().includes(term);

      const matchesMovement =
        movementFilter === "All" ||
        item.movement === movementFilter;

      const matchesDate =
        !dateFilter ||
        item.transactionTime.slice(0, 10) === dateFilter;

      return matchesSearch && matchesMovement && matchesDate;
    });
  }, [transactions, search, movementFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize)
  );

  const paginatedTransactions = filteredTransactions.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const checkOutCount = transactions.filter(
    (item) => item.movement === "Check-Out"
  ).length;

  const checkInCount = transactions.filter(
    (item) => item.movement === "Check-In"
  ).length;

  const stats = [
    {
      title: "Total Transactions",
      value: transactions.length,
      subtitle: "Recorded gate movements",
      icon: Activity,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Check-Out",
      value: checkOutCount,
      subtitle: "Students exited hostel",
      icon: ArrowUpFromLine,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Check-In",
      value: checkInCount,
      subtitle: "Students entered hostel",
      icon: ArrowDownToLine,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "QR Verified",
      value: transactions.filter(
        (item) => item.verification === "QR Scan"
      ).length,
      subtitle: "Verified through QR scanning",
      icon: ShieldCheck,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setMovementFilter("All");
    setDateFilter("");
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Activity size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              Gate Transactions
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Monitor student check-in and check-out records.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => exportCSV(filteredTransactions)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D2F61]"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* DEMO NOTICE */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-xs font-bold text-amber-900">
            Frontend Demo Mode
          </p>
          <p className="mt-1 text-[11px] leading-5 text-amber-800">
            These are sample gate transactions. Actual QR scan verification,
            entry/exit records and security staff details will come from
            backend gate transactions.
          </p>
        </div>
      </div>

      {/* ASSIGNED HOSTEL */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#123C78] to-[#24569A] p-5 text-white sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
            <Building2 size={22} />
          </div>

          <div>
            <p className="text-[10px] font-medium text-blue-100">
              MONITORING HOSTEL
            </p>
            <h2 className="mt-1 text-base font-bold">
              Boys Hostel - Block A
            </h2>
            <p className="mt-1 text-[10px] text-blue-100">
              Gate movement overview
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white/10 px-4 py-3">
          <p className="text-[10px] text-blue-100">Total Movements</p>
          <p className="mt-1 text-2xl font-bold">{transactions.length}</p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* MOVEMENT SUMMARY */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Gate Movement Summary
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Check-in and check-out distribution in sample records
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {transactions.length} Transactions
          </span>
        </div>

        <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="bg-orange-400 transition-all"
            style={{
              width: `${transactions.length ? (checkOutCount / transactions.length) * 100 : 0}%`,
            }}
          />
          <div
            className="bg-emerald-500 transition-all"
            style={{
              width: `${transactions.length ? (checkInCount / transactions.length) * 100 : 0}%`,
            }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
            <span className="text-xs text-slate-600">
              Check-Out ({checkOutCount})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs text-slate-600">
              Check-In ({checkInCount})
            </span>
          </div>
        </div>
      </div>

      {/* TRANSACTION DIRECTORY */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH AND FILTERS */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Gate Transaction Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredTransactions.length} transaction(s) found
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search student, transaction or QR ID..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Movement Type
              </span>
              <select
                value={movementFilter}
                onChange={(event) => {
                  setMovementFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              >
                <option value="All">All Movements</option>
                <option value="Check-Out">Check-Out</option>
                <option value="Check-In">Check-In</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Transaction Date
              </span>
              <input
                type="date"
                value={dateFilter}
                onChange={(event) => {
                  setDateFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              />
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={14} />
              Reset Filters
            </button>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Transaction ID",
                  "Student",
                  "Movement",
                  "Date & Time",
                  "Gate / Security",
                  "QR Reference",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedTransactions.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-slate-800">
                      {item.id}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.outpassId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-slate-800">
                      {item.student}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.rollNo}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Room {item.room}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <MovementBadge movement={item.movement} />
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {formatDate(item.transactionTime)}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {formatTime(item.transactionTime)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {item.gate}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.securityName}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-[10px] font-semibold text-slate-700">
                      {item.qrReference}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.verification}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      title="View transaction details"
                      onClick={() => setSelectedTransaction(item)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="divide-y divide-slate-100 lg:hidden">
          {paginatedTransactions.map((item) => (
            <div key={item.id} className="space-y-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {item.student}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {item.rollNo} · {item.id}
                  </p>
                </div>

                <MovementBadge movement={item.movement} />
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-[10px] text-slate-400">Outpass ID</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.outpassId}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">QR Reference</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.qrReference}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Date</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(item.transactionTime)}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Time</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatTime(item.transactionTime)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] text-slate-400">Gate</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.gate}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTransaction(item)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Eye size={14} />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedTransactions.length === 0 && (
          <div className="px-5 py-16 text-center">
            <Activity size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No transactions found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try changing your filters or search keyword.
            </p>
          </div>
        )}

        {/* PAGINATION */}
        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredTransactions.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredTransactions.length)}
            {" "}of {filteredTransactions.length} transactions
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="rounded-lg bg-[#123C78] px-3 py-2 text-xs font-bold text-white">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* TRANSACTION DETAILS MODAL */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-[#123C78]">
                  Gate Transaction Details
                </h2>
                <p className="mt-1 text-[10px] text-slate-400">
                  {selectedTransaction.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTransaction(null)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* MOVEMENT STATUS */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Movement Type
                  </p>
                  <div className="mt-2">
                    <MovementBadge movement={selectedTransaction.movement} />
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">
                    Transaction Date & Time
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {formatDateTime(selectedTransaction.transactionTime)}
                  </p>
                </div>
              </div>

              <DetailSection
                icon={UserRound}
                title="Student Information"
                items={[
                  ["Student Name", selectedTransaction.student],
                  ["Roll Number", selectedTransaction.rollNo],
                  ["Department", selectedTransaction.department],
                  ["Academic Year", selectedTransaction.year],
                  ["Hostel", selectedTransaction.hostel],
                  ["Room", selectedTransaction.room],
                ]}
              />

              <DetailSection
                icon={ClipboardList}
                title="Outpass Information"
                items={[
                  ["Outpass ID", selectedTransaction.outpassId],
                  ["QR Reference", selectedTransaction.qrReference],
                  ["Verification Method", selectedTransaction.verification],
                ]}
              />

              <DetailSection
                icon={ShieldCheck}
                title="Security Information"
                items={[
                  ["Security Staff", selectedTransaction.securityName],
                  ["Security ID", selectedTransaction.securityId],
                  ["Gate", selectedTransaction.gate],
                  ["Transaction ID", selectedTransaction.id],
                ]}
              />

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-[#416FB5]" />
                  <h3 className="text-xs font-bold text-slate-800">
                    Transaction Remarks
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-slate-600">
                  {selectedTransaction.remarks || "No remarks available."}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-blue-700" />
                  <p className="text-xs font-bold text-blue-900">
                    Caretaker Access
                  </p>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-blue-800">
                  This page is for monitoring gate transactions. Only
                  authorized security staff can record student entry and exit.
                  Caretakers cannot edit or delete transaction records.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() => setSelectedTransaction(null)}
                className="w-full rounded-xl bg-[#123C78] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0D2F61]"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CaretakerGateTransactions;
