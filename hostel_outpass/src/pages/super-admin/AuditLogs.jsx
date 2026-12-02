
import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  X,
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  User,
  Calendar,
  Monitor,
  Globe,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const initialLogs = [
  {
    id: "LOG-2026-001",
    user: "Vijay Kumar",
    email: "vijay.admin@example.com",
    role: "Super Admin",
    action: "Created User",
    module: "User Management",
    description: "Created a new hostel administrator account.",
    target: "ADM-2026-001",
    date: "01 Dec 2026",
    time: "10:30:15 AM",
    ip: "192.168.1.101",
    device: "Chrome / Windows",
    status: "Success",
  },
  {
    id: "LOG-2026-002",
    user: "Ramesh Kumar",
    email: "ramesh.admin@example.com",
    role: "Hostel Admin",
    action: "Approved Outpass",
    module: "Outpass Management",
    description: "Approved student outpass after OTP verification.",
    target: "OP-2026-001",
    date: "01 Dec 2026",
    time: "10:15:20 AM",
    ip: "192.168.1.102",
    device: "Chrome / Windows",
    status: "Success",
  },
  {
    id: "LOG-2026-003",
    user: "Suresh Rao",
    email: "suresh.care@example.com",
    role: "Caretaker",
    action: "OTP Verification",
    module: "OTP Management",
    description: "OTP verification attempt failed.",
    target: "OP-2026-003",
    date: "01 Dec 2026",
    time: "09:45:10 AM",
    ip: "192.168.1.103",
    device: "Chrome / Android",
    status: "Failed",
  },
  {
    id: "LOG-2026-004",
    user: "Security Staff 01",
    email: "security01@example.com",
    role: "Security Staff",
    action: "Student Check-Out",
    module: "Gate Management",
    description: "Recorded student departure through Main Gate.",
    target: "OP-2026-002",
    date: "01 Dec 2026",
    time: "09:20:00 AM",
    ip: "192.168.1.104",
    device: "Chrome / Android",
    status: "Success",
  },
  {
    id: "LOG-2026-005",
    user: "Ananya Sharma",
    email: "ananya.student@example.com",
    role: "Student",
    action: "Applied Outpass",
    module: "Outpass Management",
    description: "Submitted a new outpass request.",
    target: "OP-2026-004",
    date: "01 Dec 2026",
    time: "08:55:35 AM",
    ip: "192.168.1.105",
    device: "Chrome / Android",
    status: "Success",
  },
  {
    id: "LOG-2026-006",
    user: "Vijay Kumar",
    email: "vijay.admin@example.com",
    role: "Super Admin",
    action: "Updated Hostel",
    module: "Hostel Management",
    description: "Updated hostel block information.",
    target: "BLK-2026-002",
    date: "30 Nov 2026",
    time: "04:10:12 PM",
    ip: "192.168.1.101",
    device: "Chrome / Windows",
    status: "Success",
  },
  {
    id: "LOG-2026-007",
    user: "Security Staff 02",
    email: "security02@example.com",
    role: "Security Staff",
    action: "QR Scan",
    module: "QR Management",
    description: "QR code scan failed because the code was expired.",
    target: "QR-2026-005",
    date: "30 Nov 2026",
    time: "03:45:00 PM",
    ip: "192.168.1.106",
    device: "Chrome / Android",
    status: "Failed",
  },
  {
    id: "LOG-2026-008",
    user: "Ramesh Kumar",
    email: "ramesh.admin@example.com",
    role: "Hostel Admin",
    action: "Updated Student",
    module: "Student Management",
    description: "Updated student contact information.",
    target: "STU-2026-010",
    date: "30 Nov 2026",
    time: "02:20:15 PM",
    ip: "192.168.1.102",
    device: "Chrome / Windows",
    status: "Success",
  },
  {
    id: "LOG-2026-009",
    user: "Suresh Rao",
    email: "suresh.care@example.com",
    role: "Caretaker",
    action: "Rejected Outpass",
    module: "Outpass Management",
    description: "Rejected an outpass request due to incomplete details.",
    target: "OP-2026-008",
    date: "30 Nov 2026",
    time: "01:15:40 PM",
    ip: "192.168.1.103",
    device: "Chrome / Windows",
    status: "Success",
  },
  {
    id: "LOG-2026-010",
    user: "Security Staff 01",
    email: "security01@example.com",
    role: "Security Staff",
    action: "Student Check-In",
    module: "Gate Management",
    description: "Recorded student return at the Main Gate.",
    target: "OP-2026-006",
    date: "30 Nov 2026",
    time: "12:30:00 PM",
    ip: "192.168.1.104",
    device: "Chrome / Android",
    status: "Success",
  },
];

const statusStyles = {
  Success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Failed: "border-red-200 bg-red-50 text-red-700",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-[#123C78] focus:ring-4 focus:ring-blue-900/5";

const easing = [0.22, 1, 0.36, 1];

function StatCard({ title, value, icon: Icon, color, index, reduceMotion }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: easing,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -5, transition: { duration: 0.2 } }
      }
      className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <motion.h2
            key={value}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-2xl font-bold text-slate-800"
          >
            {value}
          </motion.h2>
        </div>

        <div
          className={`rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </motion.div>
  );
}

function DetailItem({ label, value }) {
  return (
    <motion.div
      whileHover={{ x: 3 }}
      className="flex flex-col gap-1 rounded-lg border border-slate-200 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/30 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
    >
      <span className="text-xs text-slate-500">{label}</span>
      <span className="break-words text-sm font-medium text-slate-700 sm:text-right">
        {value}
      </span>
    </motion.div>
  );
}

export default function AuditLogs() {
  const reduceMotion = useReducedMotion();

  const [logs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [moduleFilter, setModuleFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  const filteredLogs = useMemo(() => {
    const query = search.toLowerCase().trim();

    return logs.filter((log) => {
      const matchesSearch =
        log.id.toLowerCase().includes(query) ||
        log.user.toLowerCase().includes(query) ||
        log.email.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.module.toLowerCase().includes(query) ||
        log.target.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "All" || log.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || log.status === statusFilter;

      const matchesModule =
        moduleFilter === "All" || log.module === moduleFilter;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus &&
        matchesModule
      );
    });
  }, [logs, search, roleFilter, statusFilter, moduleFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / pageSize)
  );

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const stats = [
    {
      title: "Total Activities",
      value: logs.length,
      icon: Activity,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Successful Actions",
      value: logs.filter((log) => log.status === "Success").length,
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Failed Actions",
      value: logs.filter((log) => log.status === "Failed").length,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Today's Logs",
      value: logs.filter((log) => log.date === "01 Dec 2026").length,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const exportCSV = () => {
    if (filteredLogs.length === 0) {
      window.alert("No records available to export.");
      return;
    }

    const headers = [
      "Log ID",
      "User",
      "Email",
      "Role",
      "Action",
      "Module",
      "Description",
      "Target",
      "Date",
      "Time",
      "IP Address",
      "Device",
      "Status",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredLogs.map((log) => [
      log.id,
      log.user,
      log.email,
      log.role,
      log.action,
      log.module,
      log.description,
      log.target,
      log.date,
      log.time,
      log.ip,
      log.device,
      log.status,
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
    link.download = "system-audit-logs.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("All");
    setStatusFilter("All");
    setModuleFilter("All");
    setCurrentPage(1);
  };

  const closeModal = () => setSelectedLog(null);

  const pageVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: easing,
      }}
      className="min-h-screen overflow-x-hidden bg-[#F5F7FB] p-3 sm:p-5 lg:p-8"
    >
      <div className="mx-auto w-full max-w-7xl space-y-5 sm:space-y-6">

        {/* PAGE HEADER */}
        <motion.header
          initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
          className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">Audit Logs</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
              System Audit Logs
            </h1>

            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              Track user activities, administrative actions and system events.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={exportCSV}
            whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0d2e5e] hover:shadow-lg sm:w-auto"
          >
            <Download size={17} />
            Export CSV
          </motion.button>
        </motion.header>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.title}
              {...stat}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </section>

        {/* ACTIVITY HISTORY */}
        <motion.section
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            delay: reduceMotion ? 0 : 0.15,
          }}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          {/* SEARCH AND FILTER HEADER */}
          <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Activity History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Review recorded system activities and user actions.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto">
              <div className="relative min-w-0">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search user, action, log ID..."
                  className={`${inputClass} pl-9 sm:w-72`}
                />
              </div>

              <motion.button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                aria-expanded={showFilters}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  showFilters
                    ? "border-blue-200 bg-blue-50 text-[#123C78]"
                    : "border-slate-200 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                }`}
              >
                <Filter size={16} />
                Filters
              </motion.button>
            </div>
          </div>

          {/* ANIMATED FILTERS */}
          <AnimatePresence initial={false}>
            {showFilters && (
              <motion.div
                key="filters"
                initial={{
                  opacity: 0,
                  height: 0,
                  y: reduceMotion ? 0 : -8,
                }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{
                  opacity: 0,
                  height: 0,
                  y: reduceMotion ? 0 : -8,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                  ease: easing,
                }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      User Role
                    </label>
                    <select
                      value={roleFilter}
                      onChange={(e) => {
                        setRoleFilter(e.target.value);
                        setCurrentPage(1);
                      }}
                      className={inputClass}
                    >
                      <option value="All">All Roles</option>
                      <option value="Super Admin">Super Admin</option>
                      <option value="Hostel Admin">Hostel Admin</option>
                      <option value="Caretaker">Caretaker</option>
                      <option value="Security Staff">Security Staff</option>
                      <option value="Student">Student</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Activity Status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setCurrentPage(1);
                      }}
                      className={inputClass}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Success">Success</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Module
                    </label>
                    <select
                      value={moduleFilter}
                      onChange={(e) => {
                        setModuleFilter(e.target.value);
                        setCurrentPage(1);
                      }}
                      className={inputClass}
                    >
                      <option value="All">All Modules</option>
                      <option value="User Management">User Management</option>
                      <option value="Outpass Management">Outpass Management</option>
                      <option value="OTP Management">OTP Management</option>
                      <option value="Gate Management">Gate Management</option>
                      <option value="Hostel Management">Hostel Management</option>
                      <option value="QR Management">QR Management</option>
                      <option value="Student Management">Student Management</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <motion.button
                      type="button"
                      onClick={resetFilters}
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                    >
                      <RefreshCw size={15} />
                      Reset Filters
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* RESPONSIVE TABLE */}
          <div className="w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4 font-semibold">Log ID</th>
                  <th className="px-5 py-4 font-semibold">User</th>
                  <th className="px-5 py-4 font-semibold">Action</th>
                  <th className="px-5 py-4 font-semibold">Module</th>
                  <th className="px-5 py-4 font-semibold">Date & Time</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <AnimatePresence mode="wait">
                <motion.tbody
                  key={`${currentPage}-${search}-${roleFilter}-${statusFilter}-${moduleFilter}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                  className="divide-y divide-slate-100"
                >
                  {paginatedLogs.map((log, index) => (
                    <motion.tr
                      key={log.id}
                      initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : 12,
                      }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        delay: reduceMotion ? 0 : index * 0.045,
                      }}
                      className="transition-colors duration-200 hover:bg-blue-50/60"
                    >
                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-[#123C78]">
                          {log.id}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-800">
                          {log.user}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {log.role}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {log.action}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {log.target}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {log.module}
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm text-slate-700">{log.date}</p>
                        <p className="mt-1 text-xs text-slate-500">{log.time}</p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[log.status]}`}
                        >
                          {log.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <motion.button
                          type="button"
                          onClick={() => setSelectedLog(log)}
                          title="View Details"
                          aria-label={`View details for ${log.id}`}
                          whileHover={
                            reduceMotion
                              ? undefined
                              : { scale: 1.08, y: -2 }
                          }
                          whileTap={
                            reduceMotion ? undefined : { scale: 0.92 }
                          }
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-all duration-200 hover:border-[#123C78] hover:bg-blue-50 hover:text-[#123C78] hover:shadow-sm"
                        >
                          <Eye size={17} />
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))}

                  {paginatedLogs.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center">
                        <Activity
                          size={35}
                          className="mx-auto mb-3 text-slate-300"
                        />
                        <p className="font-medium text-slate-600">
                          No audit logs found
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          Try changing your search or filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </motion.tbody>
              </AnimatePresence>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-center text-xs text-slate-500 sm:text-left sm:text-sm">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredLogs.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}
              </span>
              {" "}to{" "}
              <span className="font-semibold text-slate-700">
                {Math.min(currentPage * pageSize, filteredLogs.length)}
              </span>
              {" "}of{" "}
              <span className="font-semibold text-slate-700">
                {filteredLogs.length}
              </span>
              {" "}records
            </p>

            <div className="flex items-center justify-center gap-2">
              <motion.button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                whileHover={
                  reduceMotion || currentPage === 1
                    ? undefined
                    : { scale: 1.06 }
                }
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-blue-50 hover:text-[#123C78] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </motion.button>

              <span className="px-3 text-sm font-medium text-slate-600">
                Page {currentPage} of {totalPages}
              </span>

              <motion.button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                whileHover={
                  reduceMotion || currentPage >= totalPages
                    ? undefined
                    : { scale: 1.06 }
                }
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-blue-50 hover:text-[#123C78] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </motion.button>
            </div>
          </div>
        </motion.section>

        <p className="text-xs leading-5 text-slate-400">
          Demo interface only. These sample audit logs are not connected to
          a live audit service. Production audit logs should be recorded
          securely on the server and should not be editable by users.
        </p>
      </div>

      {/* ANIMATED ACTIVITY DETAILS MODAL */}
      <AnimatePresence>
        {selectedLog && (
          <motion.div
            key="audit-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
            onClick={closeModal}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="audit-modal-title"
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.94,
                y: reduceMotion ? 0 : 18,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.96,
                y: reduceMotion ? 0 : 10,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
                ease: easing,
              }}
              className="my-auto max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/70 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* MODAL HEADER */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 p-4 backdrop-blur sm:p-5">
                <div>
                  <h2
                    id="audit-modal-title"
                    className="font-bold text-slate-800"
                  >
                    Activity Details
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedLog.id}
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  whileHover={reduceMotion ? undefined : { rotate: 90 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                  className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="space-y-5 p-4 sm:p-5">

                {/* STATUS */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.05 }}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-100 p-2.5 text-[#123C78]">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Activity Status
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Recorded system event
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[selectedLog.status]}`}
                  >
                    {selectedLog.status}
                  </span>
                </motion.div>

                {/* USER INFORMATION */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-800">
                    User Information
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className="rounded-lg border border-slate-200 p-3"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <User size={14} />
                        User Name
                      </div>
                      <p className="mt-2 text-sm font-medium text-slate-700">
                        {selectedLog.user}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className="rounded-lg border border-slate-200 p-3"
                    >
                      <p className="text-xs text-slate-500">Role</p>
                      <p className="mt-2 text-sm font-medium text-slate-700">
                        {selectedLog.role}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className="rounded-lg border border-slate-200 p-3 sm:col-span-2"
                    >
                      <p className="text-xs text-slate-500">Email Address</p>
                      <p className="mt-2 break-all text-sm font-medium text-slate-700">
                        {selectedLog.email}
                      </p>
                    </motion.div>
                  </div>
                </div>

                {/* ACTIVITY INFORMATION */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-800">
                    Activity Information
                  </h3>

                  <div className="space-y-2 rounded-xl border border-slate-200 p-3 sm:p-4">
                    <DetailItem label="Action" value={selectedLog.action} />
                    <DetailItem label="Module" value={selectedLog.module} />
                    <DetailItem
                      label="Target Reference"
                      value={selectedLog.target}
                    />
                    <DetailItem label="Log ID" value={selectedLog.id} />

                    <div className="border-t border-slate-100 pt-3">
                      <p className="text-xs text-slate-500">Description</p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        {selectedLog.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* TIME AND DEVICE */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-800">
                    Time & Device Information
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className="rounded-lg border border-slate-200 p-3"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Calendar size={14} />
                        Date & Time
                      </div>
                      <p className="mt-2 text-sm font-medium text-slate-700">
                        {selectedLog.date}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {selectedLog.time}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className="rounded-lg border border-slate-200 p-3"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Monitor size={14} />
                        Device
                      </div>
                      <p className="mt-2 break-words text-sm font-medium text-slate-700">
                        {selectedLog.device}
                      </p>
                    </motion.div>

                    <motion.div
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className="rounded-lg border border-slate-200 p-3 sm:col-span-2"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Globe size={14} />
                        IP Address
                      </div>
                      <p className="mt-2 text-sm font-medium text-slate-700">
                        {selectedLog.ip}
                      </p>
                    </motion.div>
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={closeModal}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="w-full rounded-lg bg-[#123C78] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0d2e5e] hover:shadow-md"
                >
                  Close Details
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
