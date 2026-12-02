
import { useMemo, useState } from "react";
import {
  KeyRound,
  Search,
  Download,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  X,
  Phone,
  UserRound,
  CalendarDays,
  ClipboardList,
  ShieldCheck,
  RefreshCw,
  RotateCcw,
  Info,
  Mail,
} from "lucide-react";

const initialRecords = [
  {
    id: "OTP-2026-001",
    requestId: "OP-2026-101",
    student: "Rahul Kumar",
    rollNo: "22CSD101",
    hostel: "Boys Hostel - Block A",
    room: "A-204",
    parentName: "Ramesh Kumar",
    parentPhone: "9876501234",
    purpose: "Personal Work",
    destination: "Srikakulam",
    generatedAt: "2026-12-02T09:00:00",
    expiresAt: "2026-12-02T09:10:00",
    status: "Pending",
  },
  {
    id: "OTP-2026-002",
    requestId: "OP-2026-102",
    student: "Priya Sharma",
    rollNo: "22CSD115",
    hostel: "Boys Hostel - Block A",
    room: "A-108",
    parentName: "Suresh Sharma",
    parentPhone: "9876501235",
    purpose: "Medical",
    destination: "City Hospital",
    generatedAt: "2026-12-02T08:30:00",
    expiresAt: "2026-12-02T08:40:00",
    status: "Verified",
  },
  {
    id: "OTP-2026-003",
    requestId: "OP-2026-103",
    student: "Arjun Reddy",
    rollNo: "23CSD022",
    hostel: "Boys Hostel - Block A",
    room: "B-305",
    parentName: "Venkat Reddy",
    parentPhone: "9876501236",
    purpose: "Family Function",
    destination: "Vizianagaram",
    generatedAt: "2026-12-02T08:00:00",
    expiresAt: "2026-12-02T08:10:00",
    status: "Expired",
  },
  {
    id: "OTP-2026-004",
    requestId: "OP-2026-104",
    student: "Sneha Rao",
    rollNo: "22CSD087",
    hostel: "Boys Hostel - Block A",
    room: "A-112",
    parentName: "Mohan Rao",
    parentPhone: "9876501237",
    purpose: "Personal Work",
    destination: "Srikakulam",
    generatedAt: "2026-12-02T07:30:00",
    expiresAt: "2026-12-02T07:40:00",
    status: "Verified",
  },
  {
    id: "OTP-2026-005",
    requestId: "OP-2026-105",
    student: "Meena Kumari",
    rollNo: "23CSD045",
    hostel: "Boys Hostel - Block A",
    room: "B-110",
    parentName: "Kiran Kumar",
    parentPhone: "9876501238",
    purpose: "Medical",
    destination: "Government Hospital",
    generatedAt: "2026-12-02T07:00:00",
    expiresAt: "2026-12-02T07:10:00",
    status: "Failed",
  },
  {
    id: "OTP-2026-006",
    requestId: "OP-2026-106",
    student: "Ananya Devi",
    rollNo: "22CSD064",
    hostel: "Boys Hostel - Block A",
    room: "A-215",
    parentName: "Ravi Devi",
    parentPhone: "9876501239",
    purpose: "Family Function",
    destination: "Palasa",
    generatedAt: "2026-12-02T06:30:00",
    expiresAt: "2026-12-02T06:40:00",
    status: "Pending",
  },
];

const statusConfig = {
  Verified: {
    color: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: CheckCircle2,
  },
  Pending: {
    color: "bg-amber-50 text-amber-700 border-amber-100",
    icon: Clock,
  },
  Expired: {
    color: "bg-red-50 text-red-700 border-red-100",
    icon: AlertTriangle,
  },
  Failed: {
    color: "bg-rose-50 text-rose-700 border-rose-100",
    icon: XCircle,
  },
};

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.Pending;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${config.color}`}>
      <Icon size={12} />
      {status}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
          <p className="mt-1 text-[10px] text-slate-400">{subtitle}</p>
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function exportCSV(records) {
  const headers = [
    "OTP Reference",
    "Outpass ID",
    "Student",
    "Roll Number",
    "Hostel",
    "Parent Name",
    "Parent Phone",
    "Purpose",
    "Generated At",
    "Expires At",
    "Status",
  ];

  const rows = records.map((item) => [
    item.id,
    item.requestId,
    item.student,
    item.rollNo,
    item.hostel,
    item.parentName,
    item.parentPhone,
    item.purpose,
    item.generatedAt,
    item.expiresAt,
    item.status,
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
  link.download = "caretaker-otp-records.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function CaretakerOTPVerification() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const [resendRecord, setResendRecord] = useState(null);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.requestId.toLowerCase().includes(term) ||
        item.parentName.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [records, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / pageSize)
  );

  const paginatedRecords = filteredRecords.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const stats = [
    {
      title: "Total OTP Records",
      value: records.length,
      subtitle: "Assigned hostel records",
      icon: KeyRound,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Verified",
      value: records.filter((item) => item.status === "Verified").length,
      subtitle: "Parent confirmation completed",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Pending",
      value: records.filter((item) => item.status === "Pending").length,
      subtitle: "Awaiting parent confirmation",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Expired / Failed",
      value: records.filter((item) =>
        ["Expired", "Failed"].includes(item.status)
      ).length,
      subtitle: "Require attention",
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPage(1);
  };

  const requestResend = () => {
    if (!resendRecord) return;

    setNotice(
      `Demo resend request prepared for ${resendRecord.parentName}. Actual OTP delivery is not connected.`
    );

    setResendRecord(null);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
            <KeyRound size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              OTP Verification
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Monitor parent OTP verification for assigned hostel outpasses.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => exportCSV(filteredRecords)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D2F61]"
        >
          <Download size={16} />
          Export Records
        </button>
      </div>

      {/* NOTICE */}
      {notice && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-800">
          <div className="flex items-start gap-2">
            <Info size={16} className="mt-0.5 shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notice"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* SECURITY NOTICE */}
      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-600" />
        <div>
          <p className="text-xs font-bold text-blue-900">
            OTP Security
          </p>
          <p className="mt-1 text-[11px] leading-5 text-blue-800">
            OTP values are never displayed in this panel. Only authorized
            verification services should validate OTPs. Caretakers can
            monitor verification status and request a resend where permitted.
          </p>
        </div>
      </div>

      {/* DEMO NOTICE */}
      <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-4">
        <p className="text-xs font-bold text-amber-900">
          Frontend Demo Mode
        </p>
        <p className="mt-1 text-[11px] leading-5 text-amber-800">
          These are sample OTP records. Resend actions only show a demo
          confirmation. Actual OTP generation, expiry, delivery and
          verification are not connected yet.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* OTP WORKFLOW */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-800">
          Parent OTP Process
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <WorkflowCard
            number="01"
            title="OTP Generated"
            description="Verification service creates a secure OTP."
            icon={KeyRound}
          />
          <WorkflowCard
            number="02"
            title="Parent Confirmation"
            description="Parent receives OTP through the configured channel."
            icon={Phone}
          />
          <WorkflowCard
            number="03"
            title="Verification Status"
            description="Verified, pending, expired or failed status is recorded."
            icon={ShieldCheck}
          />
        </div>
      </div>

      {/* RECORDS */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH AND FILTER */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                OTP Verification Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRecords.length} record(s) found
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
                placeholder="Search student, roll number or ID..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 flex-wrap gap-2">
              {["All", "Pending", "Verified", "Expired", "Failed"].map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => {
                      setStatusFilter(status);
                      setPage(1);
                    }}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                      statusFilter === status
                        ? "bg-[#123C78] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#123C78]"
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Student",
                  "OTP Reference",
                  "Parent Details",
                  "Generated / Expiry",
                  "Status",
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
              {paginatedRecords.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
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
                    <p className="text-xs font-semibold text-slate-700">
                      {item.id}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.requestId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {item.parentName}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.parentPhone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-[10px] text-slate-600">
                      {formatDate(item.generatedAt)}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Expires: {formatDate(item.expiresAt)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="View details"
                        onClick={() => setSelectedRecord(item)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={16} />
                      </button>

                      {["Pending", "Expired", "Failed"].includes(item.status) && (
                        <button
                          type="button"
                          title="Request OTP resend"
                          onClick={() => setResendRecord(item)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-700"
                        >
                          <RefreshCw size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="divide-y divide-slate-100 lg:hidden">
          {paginatedRecords.map((item) => (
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
                <StatusBadge status={item.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-[10px] text-slate-400">Parent</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.parentName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Parent Phone</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.parentPhone}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Outpass ID</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.requestId}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Purpose</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.purpose}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRecord(item)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Eye size={15} />
                  View Details
                </button>

                {["Pending", "Expired", "Failed"].includes(item.status) && (
                  <button
                    type="button"
                    onClick={() => setResendRecord(item)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-50 py-2.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                  >
                    <RefreshCw size={15} />
                    Request Resend
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedRecords.length === 0 && (
          <div className="px-5 py-16 text-center">
            <KeyRound size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No OTP records found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try changing your search or status filter.
            </p>
          </div>
        )}

        {/* PAGINATION */}
        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredRecords.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredRecords.length)}
            {" "}of {filteredRecords.length} records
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

      {/* DETAILS MODAL */}
      {selectedRecord && (
        <Modal
          title="OTP Verification Details"
          onClose={() => setSelectedRecord(null)}
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
              <div>
                <p className="text-[10px] font-semibold uppercase text-blue-600">
                  OTP Reference
                </p>
                <p className="mt-1 text-sm font-bold text-[#123C78]">
                  {selectedRecord.id}
                </p>
              </div>
              <StatusBadge status={selectedRecord.status} />
            </div>

            <DetailSection
              icon={UserRound}
              title="Student Details"
              items={[
                ["Student Name", selectedRecord.student],
                ["Roll Number", selectedRecord.rollNo],
                ["Hostel", selectedRecord.hostel],
                ["Room", selectedRecord.room],
              ]}
            />

            <DetailSection
              icon={ClipboardList}
              title="Outpass Details"
              items={[
                ["Outpass ID", selectedRecord.requestId],
                ["Purpose", selectedRecord.purpose],
                ["Destination", selectedRecord.destination],
              ]}
            />

            <DetailSection
              icon={Phone}
              title="Parent Details"
              items={[
                ["Parent Name", selectedRecord.parentName],
                ["Parent Phone", selectedRecord.parentPhone],
              ]}
            />

            <DetailSection
              icon={CalendarDays}
              title="OTP Timing"
              items={[
                ["Generated At", formatDate(selectedRecord.generatedAt)],
                ["Expires At", formatDate(selectedRecord.expiresAt)],
              ]}
            />

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
              <p className="text-xs font-bold text-emerald-800">
                Security information
              </p>
              <p className="mt-1 text-[11px] leading-5 text-emerald-700">
                The OTP value is intentionally hidden. This page displays
                only the verification status and reference information.
              </p>
            </div>
          </div>
        </Modal>
      )}

      {/* RESEND CONFIRMATION */}
      {resendRecord && (
        <Modal
          title="Request OTP Resend"
          onClose={() => setResendRecord(null)}
        >
          <div className="space-y-4">
            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-sm font-bold text-amber-900">
                Request a new OTP?
              </p>
              <p className="mt-2 text-xs leading-5 text-amber-800">
                A resend request will be prepared for the parent of{" "}
                <strong>{resendRecord.student}</strong>.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-700">
                Parent: {resendRecord.parentName}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Contact: {resendRecord.parentPhone}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Request: {resendRecord.requestId}
              </p>
            </div>

            <p className="text-[11px] leading-5 text-slate-500">
              Demo mode: this action does not send an actual SMS or OTP.
              Resend permissions and rate limits must be enforced by the
              backend.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setResendRecord(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={requestResend}
                className="flex-1 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-bold text-white hover:bg-[#0D2F61]"
              >
                Confirm Request
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function WorkflowCard({ number, title, description, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
        <Icon size={19} />
      </div>
      <div>
        <p className="text-[10px] font-bold text-[#416FB5]">
          STEP {number}
        </p>
        <p className="mt-1 text-xs font-bold text-slate-800">{title}</p>
        <p className="mt-1 text-[11px] leading-5 text-slate-500">
          {description}
        </p>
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

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
          <h2 className="text-base font-bold text-[#123C78]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export default CaretakerOTPVerification;
