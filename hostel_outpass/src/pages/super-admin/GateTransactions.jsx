
import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  LogOut,
  LogIn,
  Clock,
  CheckCircle2,
  AlertTriangle,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  MapPin,
  User,
  QrCode,
  CalendarDays,
  ShieldCheck,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

const initialTransactions = [
  {
    id: "GT-2026-001",
    outpassId: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "23CSD102",
    hostel: "Girls Block C",
    room: "C-105",
    gate: "Main Gate",
    type: "Check-Out",
    dateTime: "2026-12-01T09:15",
    securityStaff: "Ravi Kumar",
    qrReference: "QR-OP-002",
    expectedReturn: "2026-12-01T18:00",
    actualReturn: "",
    status: "Outside",
    remarks: "Verified successfully",
  },
  {
    id: "GT-2026-002",
    outpassId: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "23CSD105",
    hostel: "Boys Block A",
    room: "A-110",
    gate: "Main Gate",
    type: "Check-Out",
    dateTime: "2026-12-01T12:05",
    securityStaff: "Suresh Naidu",
    qrReference: "QR-OP-005",
    expectedReturn: "2026-12-01T19:00",
    actualReturn: "2026-12-01T18:30",
    status: "Returned",
    remarks: "Student checked out",
  },
  {
    id: "GT-2026-003",
    outpassId: "OP-2026-007",
    studentName: "Sai Teja",
    rollNumber: "23CSD107",
    hostel: "Boys Block B",
    room: "B-105",
    gate: "North Gate",
    type: "Check-Out",
    dateTime: "2026-12-01T08:45",
    securityStaff: "Ramesh Kumar",
    qrReference: "QR-OP-007",
    expectedReturn: "2026-12-01T13:00",
    actualReturn: "",
    status: "Outside",
    remarks: "QR scanned successfully",
  },
  {
    id: "GT-2026-004",
    outpassId: "OP-2026-008",
    studentName: "Anil Kumar",
    rollNumber: "23CSD108",
    hostel: "Boys Block A",
    room: "A-215",
    gate: "Main Gate",
    type: "Check-In",
    dateTime: "2026-12-01T10:20",
    securityStaff: "Ravi Kumar",
    qrReference: "QR-OP-008",
    expectedReturn: "2026-12-01T10:00",
    actualReturn: "2026-12-01T10:20",
    status: "Late Return",
    remarks: "Returned 20 minutes late",
  },
  {
    id: "GT-2026-005",
    outpassId: "OP-2026-009",
    studentName: "Divya Lakshmi",
    rollNumber: "23CSD106",
    hostel: "Girls Block C",
    room: "C-115",
    gate: "South Gate",
    type: "Check-Out",
    dateTime: "2026-12-01T11:30",
    securityStaff: "Lakshmi Rao",
    qrReference: "QR-OP-009",
    expectedReturn: "2026-12-01T17:00",
    actualReturn: "",
    status: "Outside",
    remarks: "Verified successfully",
  },
  {
    id: "GT-2026-006",
    outpassId: "OP-2026-010",
    studentName: "Rahul Kumar",
    rollNumber: "23CSD101",
    hostel: "Boys Block A",
    room: "A-204",
    gate: "Main Gate",
    type: "Check-In",
    dateTime: "2026-12-01T18:10",
    securityStaff: "Suresh Naidu",
    qrReference: "QR-OP-010",
    expectedReturn: "2026-12-01T18:00",
    actualReturn: "2026-12-01T18:10",
    status: "Late Return",
    remarks: "Returned 10 minutes late",
  },
  {
    id: "GT-2026-007",
    outpassId: "OP-2026-011",
    studentName: "Sneha Rao",
    rollNumber: "23CSD104",
    hostel: "Girls Block C",
    room: "C-210",
    gate: "South Gate",
    type: "Check-Out",
    dateTime: "2026-12-01T08:30",
    securityStaff: "Lakshmi Rao",
    qrReference: "QR-OP-011",
    expectedReturn: "2026-12-01T20:00",
    actualReturn: "",
    status: "Outside",
    remarks: "QR verified",
  },
];

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const formatDateTime = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const statusStyles = {
  Outside: "bg-amber-50 text-amber-700",
  Returned: "bg-green-50 text-green-700",
  "Late Return": "bg-red-50 text-red-700",
};

export default function GateTransactions() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [gateFilter, setGateFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [modal, setModal] = useState("");

  const checkOutCount = transactions.filter(
    (t) => t.type === "Check-Out"
  ).length;

  const checkInCount = transactions.filter(
    (t) => t.type === "Check-In"
  ).length;

  const outsideCount = transactions.filter(
    (t) => t.status === "Outside"
  ).length;

  const lateCount = transactions.filter(
    (t) => t.status === "Late Return"
  ).length;

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.outpassId.toLowerCase().includes(searchText) ||
        item.studentName.toLowerCase().includes(searchText) ||
        item.rollNumber.toLowerCase().includes(searchText) ||
        item.qrReference.toLowerCase().includes(searchText) ||
        item.securityStaff.toLowerCase().includes(searchText);

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesGate =
        gateFilter === "All" || item.gate === gateFilter;

      const matchesDate =
        !dateFilter || item.dateTime.slice(0, 10) === dateFilter;

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesGate &&
        matchesDate
      );
    });
  }, [
    transactions,
    search,
    typeFilter,
    statusFilter,
    gateFilter,
    dateFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize)
  );

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setGateFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  };

  const openDetails = (transaction) => {
    setSelectedTransaction(transaction);
    setModal("view");
  };

  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Room",
      "Gate",
      "Transaction Type",
      "Date & Time",
      "Security Staff",
      "QR Reference",
      "Expected Return",
      "Actual Return",
      "Status",
      "Remarks",
    ];

    const rows = filteredTransactions.map((t) => [
      t.id,
      t.outpassId,
      t.studentName,
      t.rollNumber,
      t.hostel,
      t.room,
      t.gate,
      t.type,
      t.dateTime,
      t.securityStaff,
      t.qrReference,
      t.expectedReturn,
      t.actualReturn,
      t.status,
      t.remarks,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "gate-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const StatCard = ({ title, value, description, icon: Icon, color }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );

  const closeModal = () => {
    setModal("");
    setSelectedTransaction(null);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={16} />
            <span>Super Admin</span>
            <span>/</span>
            <span>Gate Transactions</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            Gate Transactions
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor student check-out and check-in activities across all gates.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
        >
          <Download size={18} />
          Export Transactions
        </button>
      </div>

      {/* Demo Notice */}
      <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Demo transaction records are shown here. This page does not connect to
        a QR scanner, gate device, or live transaction database.
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Transactions"
          value={transactions.length}
          description="All gate records"
          icon={ShieldCheck}
          color="bg-blue-50 text-blue-700"
        />

        <StatCard
          title="Check-Outs"
          value={checkOutCount}
          description="Student exit records"
          icon={LogOut}
          color="bg-amber-50 text-amber-700"
        />

        <StatCard
          title="Check-Ins"
          value={checkInCount}
          description="Student entry records"
          icon={LogIn}
          color="bg-green-50 text-green-700"
        />

        <StatCard
          title="Late Returns"
          value={lateCount}
          description="Recorded late check-ins"
          icon={AlertTriangle}
          color="bg-red-50 text-red-700"
        />
      </div>

      {/* Live Movement Summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-amber-100 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <ArrowUpRight size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">
                Students Currently Outside
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                {outsideCount}
              </h2>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Based on demo transactions marked as Outside.
          </p>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <ArrowDownLeft size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">
                Students Returned
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                {transactions.filter(
                  (t) => t.status === "Returned" || t.status === "Late Return"
                ).length}
              </h2>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Includes on-time and late return records.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Filter size={17} />
          Search & Filters
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <div className="relative xl:col-span-2">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search transaction, student, QR..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All Transaction Types</option>
            <option value="Check-Out">Check-Out</option>
            <option value="Check-In">Check-In</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All Status</option>
            <option value="Outside">Outside</option>
            <option value="Returned">Returned</option>
            <option value="Late Return">Late Return</option>
          </select>

          <select
            value={gateFilter}
            onChange={(e) => {
              setGateFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All Gates</option>
            <option value="Main Gate">Main Gate</option>
            <option value="North Gate">North Gate</option>
            <option value="South Gate">South Gate</option>
          </select>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            <label className="text-sm text-slate-500">
              Transaction Date:
            </label>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={`${inputClass} sm:max-w-xs`}
            />
          </div>

          <button
            onClick={resetFilters}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Gate Transaction Records
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Student movement history recorded at hostel gates.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {filteredTransactions.length} records found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Transaction ID</th>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Gate</th>
                <th className="px-5 py-4 font-semibold">Movement</th>
                <th className="px-5 py-4 font-semibold">Date & Time</th>
                <th className="px-5 py-4 font-semibold">Security Staff</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedTransactions.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#123C78]">
                      {item.id}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.outpassId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {item.studentName}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.rollNumber}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.hostel} · {item.room}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <MapPin size={15} className="text-slate-400" />
                      {item.gate}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        item.type === "Check-Out"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-green-50 text-green-700"
                      }`}
                    >
                      {item.type === "Check-Out" ? (
                        <LogOut size={13} />
                      ) : (
                        <LogIn size={13} />
                      )}
                      {item.type}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {formatDateTime(item.dateTime)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {item.securityStaff}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => openDetails(item)}
                      title="View Transaction"
                      className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {paginatedTransactions.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <ShieldCheck
                      size={32}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="font-medium text-slate-600">
                      No transactions found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="rounded-md border border-slate-200 px-2 py-1 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <span>
              Showing{" "}
              {filteredTransactions.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
              {" - "}
              {Math.min(
                currentPage * pageSize,
                filteredTransactions.length
              )}{" "}
              of {filteredTransactions.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-slate-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {modal === "view" && selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Transaction Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedTransaction.id}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
              <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                <div className="rounded-lg bg-white p-3 text-[#123C78]">
                  {selectedTransaction.type === "Check-Out" ? (
                    <LogOut size={24} />
                  ) : (
                    <LogIn size={24} />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">
                    {selectedTransaction.type}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedTransaction.outpassId}
                  </p>
                </div>
                <span
                  className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyles[selectedTransaction.status]
                  }`}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                  <User size={17} className="text-[#123C78]" />
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Student Name", selectedTransaction.studentName],
                    ["Roll Number", selectedTransaction.rollNumber],
                    ["Hostel", selectedTransaction.hostel],
                    ["Room", selectedTransaction.room],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-slate-100 p-3"
                    >
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                  <CalendarDays size={17} className="text-[#123C78]" />
                  Gate Movement
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Gate", selectedTransaction.gate],
                    ["Movement Type", selectedTransaction.type],
                    ["Transaction Time", formatDateTime(selectedTransaction.dateTime)],
                    ["Expected Return", formatDateTime(selectedTransaction.expectedReturn)],
                    ["Actual Return", formatDateTime(selectedTransaction.actualReturn)],
                    ["Security Staff", selectedTransaction.securityStaff],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-slate-100 p-3"
                    >
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                  <QrCode size={17} className="text-[#123C78]" />
                  QR Verification
                </h3>

                <div className="rounded-lg border border-slate-100 p-4">
                  <p className="text-xs text-slate-400">QR Reference</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {selectedTransaction.qrReference}
                  </p>
                  <p className="mt-3 text-xs text-slate-400">Remarks</p>
                  <p className="mt-1 text-sm text-slate-700">
                    {selectedTransaction.remarks}
                  </p>
                </div>
              </section>
            </div>

            <div className="border-t border-slate-100 px-6 py-4">
              <button
                onClick={closeModal}
                className="w-full rounded-lg bg-[#123C78] py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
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

