
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Search,
  Download,
  Eye,
  LogOut,
  LogIn,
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
  ArrowLeftRight,
  FileText,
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
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50";

const formatDateTime = (value) => {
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
};

const statusStyles = {
  Outside: "bg-amber-50 text-amber-700",
  Returned: "bg-emerald-50 text-emerald-700",
  "Late Return": "bg-rose-50 text-rose-700",
};

const typeStyles = {
  "Check-Out": "bg-amber-50 text-amber-700",
  "Check-In": "bg-emerald-50 text-emerald-700",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

function MotionDiv({ children, reduceMotion, ...props }) {
  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={itemVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    Outside: "bg-amber-500",
    Returned: "bg-emerald-500",
    "Late Return": "bg-rose-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-xs ${
        statusStyles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          colors[status] || "bg-slate-400"
        }`}
      />
      {status}
    </span>
  );
}

function MovementBadge({ type }) {
  const isCheckout = type === "Check-Out";
  const Icon = isCheckout ? LogOut : LogIn;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ${
        typeStyles[type] || "bg-slate-100 text-slate-600"
      }`}
    >
      <Icon size={13} />
      {type}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    amber: "bg-amber-50 text-amber-600 ring-amber-100",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    red: "bg-rose-50 text-rose-600 ring-rose-100",
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow hover:border-blue-200 hover:shadow-lg sm:p-5"
    >
      <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-slate-500 sm:text-sm">
          {title}
        </p>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${colors[color]}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <div className="relative mt-4">
        <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
          {value}
        </h3>
        <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function SummaryCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -4 }}
      className={`group rounded-2xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5 ${colors[color]}`}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-current/10 p-3 transition-transform duration-300 group-hover:scale-110">
          <Icon size={22} />
        </div>

        <div className="min-w-0">
          <p className="text-xs text-slate-500 sm:text-sm">{title}</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-800">{value}</h2>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-slate-400 sm:text-xs">
        {description}
      </p>
    </motion.div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-white p-3">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-slate-700">
        {value || "—"}
      </p>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <FileText size={27} />
      </div>
      <p className="mt-4 text-sm font-semibold text-slate-700">
        No transactions found
      </p>
      <p className="mt-1 text-xs text-slate-400">
        Try changing your search or filters.
      </p>
    </motion.div>
  );
}

export default function GateTransactions() {
  const reduceMotion = useReducedMotion();

  const [transactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [gateFilter, setGateFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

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

  const returnedCount = transactions.filter(
    (t) => t.status === "Returned" || t.status === "Late Return"
  ).length;

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.outpassId.toLowerCase().includes(searchText) ||
        item.studentName.toLowerCase().includes(searchText) ||
        item.rollNumber.toLowerCase().includes(searchText) ||
        item.qrReference.toLowerCase().includes(searchText) ||
        item.securityStaff.toLowerCase().includes(searchText) ||
        item.hostel.toLowerCase().includes(searchText);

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
  };

  const closeModal = () => {
    setSelectedTransaction(null);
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
          .map(
            (value) => `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "gate-transactions.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
      className="min-w-0 space-y-5 pb-6 sm:space-y-6"
    >
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck size={15} />
            <span>Super Admin</span>
            <span>/</span>
            <span className="text-[#416FB5]">Gate Transactions</span>
          </div>

          <h1 className="mt-2 text-xl font-bold tracking-tight text-[#123C78] sm:text-2xl lg:text-3xl">
            Gate Transactions
          </h1>

          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
            Monitor student check-out and check-in activities across all gates.
          </p>
        </div>

        <motion.button
          type="button"
          onClick={exportCSV}
          whileHover={reduceMotion ? {} : { y: -2, scale: 1.02 }}
          whileTap={reduceMotion ? {} : { scale: 0.97 }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0D2E60] hover:shadow-lg sm:w-auto"
        >
          <Download size={17} />
          Export Transactions
        </motion.button>
      </div>

      {/* DEMO NOTICE */}
      <motion.div
        variants={itemVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-800 sm:text-sm"
      >
        <ShieldCheck size={18} className="mt-0.5 shrink-0" />
        <p>
          Demo transaction records are shown here. This page does not connect
          to a QR scanner, gate device, or live transaction database.
        </p>
      </motion.div>

      {/* STATISTICS */}
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4 sm:gap-4"
      >
        <StatCard
          title="Total Transactions"
          value={transactions.length}
          description="All gate records"
          icon={ShieldCheck}
          color="blue"
        />

        <StatCard
          title="Check-Outs"
          value={checkOutCount}
          description="Student exit records"
          icon={LogOut}
          color="amber"
        />

        <StatCard
          title="Check-Ins"
          value={checkInCount}
          description="Student entry records"
          icon={LogIn}
          color="green"
        />

        <StatCard
          title="Late Returns"
          value={lateCount}
          description="Recorded late check-ins"
          icon={AlertTriangle}
          color="red"
        />
      </motion.div>

      {/* MOVEMENT SUMMARY */}
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
      >
        <SummaryCard
          title="Students Currently Outside"
          value={outsideCount}
          description="Based on records marked as Outside."
          icon={ArrowUpRight}
          color="amber"
        />

        <SummaryCard
          title="Students Returned"
          value={returnedCount}
          description="Includes on-time and late return records."
          icon={ArrowDownLeft}
          color="green"
        />
      </motion.div>

      {/* FILTER SECTION */}
      <motion.section
        variants={itemVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#416FB5]">
              <Filter size={17} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Search & Filters
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Find specific gate transactions
              </p>
            </div>
          </div>

          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500 sm:inline-flex">
            {filteredTransactions.length} results
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <div className="relative min-w-0 xl:col-span-2">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search transaction, student, QR..."
              aria-label="Search transactions"
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter transaction type"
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
            aria-label="Filter transaction status"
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
            aria-label="Filter gate"
            className={inputClass}
          >
            <option value="All">All Gates</option>
            <option value="Main Gate">Main Gate</option>
            <option value="North Gate">North Gate</option>
            <option value="South Gate">South Gate</option>
          </select>
        </div>

        <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label
              htmlFor="transaction-date"
              className="text-xs font-medium text-slate-500"
            >
              Transaction Date
            </label>

            <input
              id="transaction-date"
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={`${inputClass} sm:w-auto`}
            />
          </div>

          <motion.button
            type="button"
            onClick={resetFilters}
            whileHover={reduceMotion ? {} : { scale: 1.03 }}
            whileTap={reduceMotion ? {} : { scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
          >
            <X size={15} />
            Reset Filters
          </motion.button>
        </div>
      </motion.section>

      {/* TRANSACTION RECORDS */}
      <motion.section
        variants={itemVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:p-5">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#416FB5]">
                <ArrowLeftRight size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800 sm:text-base">
                  Gate Transaction Records
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Student movement history recorded at hostel gates.
                </p>
              </div>
            </div>
          </div>

          <span className="text-xs font-semibold text-slate-500">
            {filteredTransactions.length} records found
          </span>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50/80">
              <tr>
                {[
                  "TRANSACTION ID",
                  "STUDENT",
                  "GATE",
                  "MOVEMENT",
                  "DATE & TIME",
                  "SECURITY STAFF",
                  "STATUS",
                  "ACTION",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap px-5 py-4 text-[10px] font-bold tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <AnimatePresence mode="popLayout">
                {paginatedTransactions.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.22, delay: reduceMotion ? 0 : index * 0.035 }}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-[#123C78]">
                        {item.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.outpassId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-[#123C78]">
                          {item.studentName
                            .split(" ")
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-700">
                            {item.studentName}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.rollNumber}
                          </p>
                          <p className="mt-1 text-[11px] text-slate-400">
                            {item.hostel} · {item.room}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <MapPin size={15} className="shrink-0 text-slate-400" />
                        {item.gate}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <MovementBadge type={item.type} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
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
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4">
                      <motion.button
                        type="button"
                        onClick={() => openDetails(item)}
                        title="View Transaction"
                        aria-label={`View transaction ${item.id}`}
                        whileHover={reduceMotion ? {} : { scale: 1.12 }}
                        whileTap={reduceMotion ? {} : { scale: 0.9 }}
                        className="rounded-lg p-2 text-slate-400 transition-all hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={17} />
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {paginatedTransactions.length === 0 && (
                <tr>
                  <td colSpan="8">
                    <EmptyState />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE AND TABLET CARDS */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-3 bg-slate-50/50 p-3 min-[560px]:grid-cols-2 lg:hidden sm:p-4"
        >
          <AnimatePresence mode="popLayout">
            {paginatedTransactions.map((item, index) => (
              <motion.article
                key={item.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: reduceMotion ? 0 : index * 0.04 }}
                whileHover={reduceMotion ? {} : { y: -3 }}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                      <ShieldCheck size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#123C78]">
                        {item.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.outpassId}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={item.status} />
                </div>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                      {item.studentName
                        .split(" ")
                        .map((word) => word[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {item.studentName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.rollNumber}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-400">Gate</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <MapPin size={13} className="shrink-0 text-slate-400" />
                        {item.gate}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] text-slate-400">Movement</p>
                      <div className="mt-1">
                        <MovementBadge type={item.type} />
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] text-slate-400">Date & Time</p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {formatDateTime(item.dateTime)}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] text-slate-400">Security Staff</p>
                      <p className="mt-1 truncate text-xs font-semibold text-slate-700">
                        {item.securityStaff}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="truncate text-[11px] text-slate-400">
                      {item.hostel} · {item.room}
                    </span>

                    <motion.button
                      type="button"
                      onClick={() => openDetails(item)}
                      whileTap={reduceMotion ? {} : { scale: 0.96 }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100"
                    >
                      <Eye size={14} />
                      Details
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

          {paginatedTransactions.length === 0 && (
            <div className="col-span-full">
              <EmptyState />
            </div>
          )}
        </motion.div>

        {/* PAGINATION */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 sm:justify-start">
            <span>Rows per page:</span>

            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 outline-none transition-all focus:border-blue-400"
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

          <div className="flex items-center justify-center gap-2">
            <motion.button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((p) => Math.max(1, p - 1))
              }
              aria-label="Previous page"
              whileTap={reduceMotion ? {} : { scale: 0.9 }}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </motion.button>

            <span className="min-w-24 rounded-lg bg-[#123C78] px-3 py-2 text-center text-xs font-semibold text-white">
              Page {currentPage} of {totalPages}
            </span>

            <motion.button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              aria-label="Next page"
              whileTap={reduceMotion ? {} : { scale: 0.9 }}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* TRANSACTION DETAILS MODAL */}
      <AnimatePresence>
        {selectedTransaction && (
          <motion.div
            key="transaction-modal"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              {/* MODAL HEADER */}
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6">
                <div>
                  <h2 className="text-base font-bold text-[#123C78] sm:text-lg">
                    Transaction Details
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {selectedTransaction.id}
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close transaction details"
                  whileHover={reduceMotion ? {} : { rotate: 90 }}
                  whileTap={reduceMotion ? {} : { scale: 0.9 }}
                  className="rounded-xl p-2 text-slate-400 transition-all hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* MODAL CONTENT */}
              <div className="max-h-[calc(100dvh-160px)] space-y-5 overflow-y-auto p-4 sm:p-6">
                {/* MOVEMENT SUMMARY */}
                <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-blue-50 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#123C78] shadow-sm">
                    {selectedTransaction.type === "Check-Out" ? (
                      <LogOut size={23} />
                    ) : (
                      <LogIn size={23} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-800">
                      {selectedTransaction.type}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedTransaction.outpassId}
                    </p>
                  </div>

                  <StatusBadge status={selectedTransaction.status} />
                </div>

                {/* STUDENT INFORMATION */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <User size={17} className="text-[#416FB5]" />
                    Student Information
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InfoItem
                      label="Student Name"
                      value={selectedTransaction.studentName}
                    />
                    <InfoItem
                      label="Roll Number"
                      value={selectedTransaction.rollNumber}
                    />
                    <InfoItem
                      label="Hostel"
                      value={selectedTransaction.hostel}
                    />
                    <InfoItem
                      label="Room"
                      value={selectedTransaction.room}
                    />
                  </div>
                </section>

                {/* GATE MOVEMENT */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <CalendarDays size={17} className="text-[#416FB5]" />
                    Gate Movement
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InfoItem
                      label="Gate"
                      value={selectedTransaction.gate}
                    />
                    <InfoItem
                      label="Movement Type"
                      value={selectedTransaction.type}
                    />
                    <InfoItem
                      label="Transaction Time"
                      value={formatDateTime(selectedTransaction.dateTime)}
                    />
                    <InfoItem
                      label="Expected Return"
                      value={formatDateTime(selectedTransaction.expectedReturn)}
                    />
                    <InfoItem
                      label="Actual Return"
                      value={formatDateTime(selectedTransaction.actualReturn)}
                    />
                    <InfoItem
                      label="Security Staff"
                      value={selectedTransaction.securityStaff}
                    />
                  </div>
                </section>

                {/* QR VERIFICATION */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <QrCode size={17} className="text-[#416FB5]" />
                    QR Verification
                  </h3>

                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-[11px] text-slate-400">
                      QR Reference
                    </p>
                    <p className="mt-1 break-all text-sm font-bold text-slate-700">
                      {selectedTransaction.qrReference}
                    </p>

                    <div className="my-3 border-t border-slate-200" />

                    <p className="text-[11px] text-slate-400">Remarks</p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      {selectedTransaction.remarks || "No remarks available"}
                    </p>
                  </div>
                </section>
              </div>

              {/* MODAL FOOTER */}
              <div className="border-t border-slate-100 p-4 sm:px-6">
                <motion.button
                  type="button"
                  onClick={closeModal}
                  whileHover={reduceMotion ? {} : { y: -2 }}
                  whileTap={reduceMotion ? {} : { scale: 0.98 }}
                  className="w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0D2E60] hover:shadow-md"
                >
                  Close Details
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="pt-1 text-center text-[10px] text-slate-400 sm:text-xs">
        Hostel Outpass Management System · Gate Monitoring · Demo Data
      </p>
    </motion.div>
  );
}
