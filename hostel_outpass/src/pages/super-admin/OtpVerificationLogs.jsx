
import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  CalendarDays,
  FileText,
  KeyRound,
} from "lucide-react";

const initialLogs = [
  {
    id: "OTP-2026-001",
    outpassId: "OP-2026-001",
    studentName: "Rahul Kumar",
    rollNumber: "23CSD101",
    parentName: "Ramesh Kumar",
    parentPhone: "9876543210",
    otpReference: "REF-81021",
    status: "Verified",
    attempts: 1,
    sentAt: "2026-12-01T09:30",
    verifiedAt: "2026-12-01T09:34",
    expiresAt: "2026-12-01T09:40",
    channel: "SMS",
    remarks: "OTP verified successfully",
  },
  {
    id: "OTP-2026-002",
    outpassId: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "23CSD102",
    parentName: "Suresh Sharma",
    parentPhone: "9876543211",
    otpReference: "REF-81022",
    status: "Verified",
    attempts: 2,
    sentAt: "2026-12-01T08:15",
    verifiedAt: "2026-12-01T08:19",
    expiresAt: "2026-12-01T08:25",
    channel: "SMS",
    remarks: "Verified after second attempt",
  },
  {
    id: "OTP-2026-003",
    outpassId: "OP-2026-003",
    studentName: "Arjun Reddy",
    rollNumber: "23CSD103",
    parentName: "Venkat Reddy",
    parentPhone: "9876543212",
    otpReference: "REF-81023",
    status: "Pending",
    attempts: 0,
    sentAt: "2026-12-01T10:20",
    verifiedAt: "",
    expiresAt: "2026-12-01T10:30",
    channel: "SMS",
    remarks: "Waiting for parent verification",
  },
  {
    id: "OTP-2026-004",
    outpassId: "OP-2026-004",
    studentName: "Sneha Rao",
    rollNumber: "23CSD104",
    parentName: "Rao Kumar",
    parentPhone: "9876543213",
    otpReference: "REF-81024",
    status: "Expired",
    attempts: 0,
    sentAt: "2026-11-29T15:10",
    verifiedAt: "",
    expiresAt: "2026-11-29T15:20",
    channel: "SMS",
    remarks: "OTP validity period ended",
  },
  {
    id: "OTP-2026-005",
    outpassId: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "23CSD105",
    parentName: "Mohan Kumar",
    parentPhone: "9876543214",
    otpReference: "REF-81025",
    status: "Failed",
    attempts: 3,
    sentAt: "2026-12-01T08:00",
    verifiedAt: "",
    expiresAt: "2026-12-01T08:10",
    channel: "SMS",
    remarks: "Maximum verification attempts reached",
  },
  {
    id: "OTP-2026-006",
    outpassId: "OP-2026-006",
    studentName: "Divya Lakshmi",
    rollNumber: "23CSD106",
    parentName: "Ravi Kumar",
    parentPhone: "9876543215",
    otpReference: "REF-81026",
    status: "Verified",
    attempts: 1,
    sentAt: "2026-12-01T11:00",
    verifiedAt: "2026-12-01T11:02",
    expiresAt: "2026-12-01T11:10",
    channel: "SMS",
    remarks: "OTP verified successfully",
  },
  {
    id: "OTP-2026-007",
    outpassId: "OP-2026-007",
    studentName: "Sai Teja",
    rollNumber: "23CSD107",
    parentName: "Srinivas",
    parentPhone: "9876543216",
    otpReference: "REF-81027",
    status: "Verified",
    attempts: 1,
    sentAt: "2026-12-01T07:45",
    verifiedAt: "2026-12-01T07:47",
    expiresAt: "2026-12-01T07:55",
    channel: "SMS",
    remarks: "OTP verified successfully",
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
  Verified: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Expired: "bg-slate-100 text-slate-600",
  Failed: "bg-red-50 text-red-700",
};

export default function OtpVerificationLogs() {
  const [logs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [channelFilter, setChannelFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [selectedLog, setSelectedLog] = useState(null);
  const [modal, setModal] = useState("");

  const total = logs.length;
  const verified = logs.filter((l) => l.status === "Verified").length;
  const pending = logs.filter((l) => l.status === "Pending").length;
  const expired = logs.filter((l) => l.status === "Expired").length;
  const failed = logs.filter((l) => l.status === "Failed").length;

  const filteredLogs = useMemo(() => {
    return logs.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.outpassId.toLowerCase().includes(searchText) ||
        item.studentName.toLowerCase().includes(searchText) ||
        item.rollNumber.toLowerCase().includes(searchText) ||
        item.parentName.toLowerCase().includes(searchText) ||
        item.parentPhone.includes(searchText) ||
        item.otpReference.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesChannel =
        channelFilter === "All" || item.channel === channelFilter;

      const matchesDate =
        !dateFilter || item.sentAt.slice(0, 10) === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesChannel &&
        matchesDate
      );
    });
  }, [logs, search, statusFilter, channelFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / pageSize)
  );

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setChannelFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Log ID",
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Parent Name",
      "Parent Phone",
      "OTP Reference",
      "Status",
      "Attempts",
      "Sent At",
      "Verified At",
      "Expires At",
      "Channel",
      "Remarks",
    ];

    const rows = filteredLogs.map((l) => [
      l.id,
      l.outpassId,
      l.studentName,
      l.rollNumber,
      l.parentName,
      l.parentPhone,
      l.otpReference,
      l.status,
      l.attempts,
      l.sentAt,
      l.verifiedAt,
      l.expiresAt,
      l.channel,
      l.remarks,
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
    link.download = "otp-verification-logs.csv";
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
    setSelectedLog(null);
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
            <span>OTP Verification Logs</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            OTP Verification Logs
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor parent OTP delivery, verification attempts and verification status.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
        >
          <Download size={18} />
          Export Logs
        </button>
      </div>

      {/* Demo Notice */}
      <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Demo records are displayed here. OTP values are not stored or shown.
        This page does not send SMS messages or perform live verification.
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total OTP Logs"
          value={total}
          description="All recorded OTP events"
          icon={FileText}
          color="bg-blue-50 text-blue-700"
        />

        <StatCard
          title="Verified"
          value={verified}
          description="Successfully verified"
          icon={CheckCircle2}
          color="bg-green-50 text-green-700"
        />

        <StatCard
          title="Pending"
          value={pending}
          description="Awaiting verification"
          icon={Clock}
          color="bg-amber-50 text-amber-700"
        />

        <StatCard
          title="Expired"
          value={expired}
          description="Validity period ended"
          icon={AlertTriangle}
          color="bg-slate-100 text-slate-600"
        />

        <StatCard
          title="Failed"
          value={failed}
          description="Verification unsuccessful"
          icon={XCircle}
          color="bg-red-50 text-red-700"
        />
      </div>

      {/* Verification Summary */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Verification Summary
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Distribution of OTP verification outcomes in the demo records.
            </p>
          </div>

          <span className="text-sm font-semibold text-[#123C78]">
            {total ? Math.round((verified / total) * 100) : 0}% verified
          </span>
        </div>

        <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
          {total > 0 && (
            <>
              <div
                className="bg-green-500"
                style={{ width: `${(verified / total) * 100}%` }}
              />
              <div
                className="bg-amber-400"
                style={{ width: `${(pending / total) * 100}%` }}
              />
              <div
                className="bg-slate-400"
                style={{ width: `${(expired / total) * 100}%` }}
              />
              <div
                className="bg-red-500"
                style={{ width: `${(failed / total) * 100}%` }}
              />
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            Verified ({verified})
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            Pending ({pending})
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
            Expired ({expired})
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            Failed ({failed})
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Filter size={17} />
          Search & Filters
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
              placeholder="Search log ID, student, parent, phone..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All Verification Status</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Expired">Expired</option>
            <option value="Failed">Failed</option>
          </select>

          <select
            value={channelFilter}
            onChange={(e) => {
              setChannelFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All Channels</option>
            <option value="SMS">SMS</option>
            <option value="Email">Email</option>
          </select>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            <label className="text-sm text-slate-500">
              Sent Date:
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

      {/* OTP Logs Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              OTP Verification Records
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Parent verification activity linked to student outpass requests.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {filteredLogs.length} records found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Log / Outpass ID</th>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Parent Details</th>
                <th className="px-5 py-4 font-semibold">Sent At</th>
                <th className="px-5 py-4 font-semibold">Attempts</th>
                <th className="px-5 py-4 font-semibold">Channel</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedLogs.map((item) => (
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
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {item.parentName}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.parentPhone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {formatDateTime(item.sentAt)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="font-semibold text-slate-700">
                      {item.attempts}
                    </span>
                    <span className="ml-1 text-xs text-slate-400">
                      / 3
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {item.channel}
                    </span>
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
                      onClick={() => {
                        setSelectedLog(item);
                        setModal("view");
                      }}
                      title="View OTP Log"
                      className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {paginatedLogs.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <KeyRound
                      size={32}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="font-medium text-slate-600">
                      No OTP logs found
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
              {filteredLogs.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
              {" - "}
              {Math.min(currentPage * pageSize, filteredLogs.length)} of{" "}
              {filteredLogs.length}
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

      {/* Log Details Modal */}
      {modal === "view" && selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  OTP Log Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedLog.id}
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
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">
                    OTP Verification
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Outpass: {selectedLog.outpassId}
                  </p>
                </div>
                <span
                  className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyles[selectedLog.status]
                  }`}
                >
                  {selectedLog.status}
                </span>
              </div>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                  <User size={17} className="text-[#123C78]" />
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Student Name", selectedLog.studentName],
                    ["Roll Number", selectedLog.rollNumber],
                    ["Outpass ID", selectedLog.outpassId],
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
                  <Phone size={17} className="text-[#123C78]" />
                  Parent Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Parent Name", selectedLog.parentName],
                    ["Parent Phone", selectedLog.parentPhone],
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
                  <KeyRound size={17} className="text-[#123C78]" />
                  Verification Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["OTP Reference", selectedLog.otpReference],
                    ["Verification Channel", selectedLog.channel],
                    ["Attempts", `${selectedLog.attempts} / 3`],
                    ["Sent At", formatDateTime(selectedLog.sentAt)],
                    ["Verified At", formatDateTime(selectedLog.verifiedAt)],
                    ["Expires At", formatDateTime(selectedLog.expiresAt)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-slate-100 p-3"
                    >
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-slate-100 p-3">
                  <p className="text-xs text-slate-400">Remarks</p>
                  <p className="mt-1 text-sm text-slate-700">
                    {selectedLog.remarks}
                  </p>
                </div>
              </section>

              <div className="rounded-lg border border-amber-100 bg-amber-50 p-3">
                <p className="text-xs font-medium text-amber-800">
                  Security Notice
                </p>
                <p className="mt-1 text-xs text-amber-700">
                  OTP values must never be stored in plain text or exposed in
                  administrative logs. Only verification references and
                  outcomes should be retained.
                </p>
              </div>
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


