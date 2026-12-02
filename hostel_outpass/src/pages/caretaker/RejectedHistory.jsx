
import { useMemo, useState } from "react";
import {
  ClipboardX,
  Search,
  Download,
  CalendarDays,
  UserRound,
  Building2,
  Clock,
  Eye,
  X,
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  RotateCcw,
  FileText,
  MapPin,
  Phone,
  Filter,
  XCircle,
  ShieldCheck,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-105",
    student: "Meena Kumari",
    rollNo: "23CSD045",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-110",
    phone: "9876543214",
    parentName: "Kiran Kumar",
    parentPhone: "9876501238",
    reason: "Medical",
    destination: "Government Hospital",
    departureDate: "2026-12-02",
    departureTime: "09:00 AM",
    returnDate: "2026-12-02",
    returnTime: "12:00 PM",
    requestDate: "2026-11-30",
    rejectedDate: "2026-12-01T11:30:00",
    otpStatus: "Verified",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Additional approval required for this medical visit.",
  },
  {
    id: "OP-2026-108",
    student: "Karthik Rao",
    rollNo: "22CSD072",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-210",
    phone: "9876543216",
    parentName: "Ramesh Rao",
    parentPhone: "9876501240",
    reason: "Personal Work",
    destination: "Visakhapatnam",
    departureDate: "2026-12-03",
    departureTime: "10:00 AM",
    returnDate: "2026-12-03",
    returnTime: "07:00 PM",
    requestDate: "2026-12-01",
    rejectedDate: "2026-12-01T15:45:00",
    otpStatus: "Verified",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Requested destination details were incomplete.",
  },
  {
    id: "OP-2026-110",
    student: "Sanjay Kumar",
    rollNo: "23CSD058",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-205",
    phone: "9876543217",
    parentName: "Mohan Kumar",
    parentPhone: "9876501241",
    reason: "Family Function",
    destination: "Palasa",
    departureDate: "2026-12-04",
    departureTime: "08:00 AM",
    returnDate: "2026-12-04",
    returnTime: "08:00 PM",
    requestDate: "2026-12-01",
    rejectedDate: "2026-12-02T09:15:00",
    otpStatus: "Pending",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Parent confirmation was not completed.",
  },
  {
    id: "OP-2026-112",
    student: "Naveen Reddy",
    rollNo: "22CSD090",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-115",
    phone: "9876543218",
    parentName: "Venkat Reddy",
    parentPhone: "9876501242",
    reason: "Personal Work",
    destination: "Srikakulam",
    departureDate: "2026-12-05",
    departureTime: "09:00 AM",
    returnDate: "2026-12-05",
    returnTime: "06:00 PM",
    requestDate: "2026-12-02",
    rejectedDate: "2026-12-02T10:20:00",
    otpStatus: "Verified",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Outpass duration exceeds the permitted limit.",
  },
  {
    id: "OP-2026-114",
    student: "Rohit Sharma",
    rollNo: "23CSD062",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-212",
    phone: "9876543219",
    parentName: "Amit Sharma",
    parentPhone: "9876501243",
    reason: "Medical",
    destination: "Private Clinic",
    departureDate: "2026-12-06",
    departureTime: "11:00 AM",
    returnDate: "2026-12-06",
    returnTime: "02:00 PM",
    requestDate: "2026-12-02",
    rejectedDate: "2026-12-02T12:10:00",
    otpStatus: "Verified",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Medical supporting details were not provided.",
  },
];

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(
    value.length === 10 ? `${value}T00:00:00` : value
  );

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value) {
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
  const styles = {
    Verified: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Expired: "bg-red-50 text-red-700",
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status === "Verified" ? (
        <CheckCircle2 size={12} />
      ) : (
        <Clock size={12} />
      )}
      {status}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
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
    "Outpass ID",
    "Student",
    "Roll Number",
    "Hostel",
    "Room",
    "Reason",
    "Destination",
    "Departure Date",
    "Return Date",
    "OTP Status",
    "Rejected By",
    "Rejected Date",
    "Rejection Reason",
  ];

  const rows = records.map((item) => [
    item.id,
    item.student,
    item.rollNo,
    item.hostel,
    item.room,
    item.reason,
    item.destination,
    item.departureDate,
    item.returnDate,
    item.otpStatus,
    item.rejectedBy,
    item.rejectedDate,
    item.rejectionReason,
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
  link.download = "caretaker-rejected-history.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function CaretakerRejectedHistory() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [otpFilter, setOtpFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.destination.toLowerCase().includes(term);

      const matchesOTP =
        otpFilter === "All" || item.otpStatus === otpFilter;

      const matchesDate =
        !dateFilter ||
        item.rejectedDate.slice(0, 10) === dateFilter;

      return matchesSearch && matchesOTP && matchesDate;
    });
  }, [records, search, otpFilter, dateFilter]);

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
      title: "Total Rejected",
      value: records.length,
      subtitle: "Rejected outpass requests",
      icon: ClipboardX,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "OTP Verified",
      value: records.filter((item) => item.otpStatus === "Verified").length,
      subtitle: "Parent verification completed",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "OTP Pending",
      value: records.filter((item) => item.otpStatus === "Pending").length,
      subtitle: "Parent verification incomplete",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Today's Rejections",
      value: records.filter(
        (item) => item.rejectedDate.slice(0, 10) === "2026-12-02"
      ).length,
      subtitle: "Sample records for 02 Dec 2026",
      icon: CalendarDays,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setOtpFilter("All");
    setDateFilter("");
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <ClipboardX size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              Rejected History
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Review rejected outpass applications and their rejection reasons.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => exportCSV(filteredRecords)}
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
            These are sample rejected records. Actual rejection history
            must be retrieved from the authorized hostel workflow and
            database during backend integration.
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* REJECTION POLICY */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Rejection Record Information
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Each rejected application should retain its original request,
              decision timestamp, authorized decision-maker and rejection reason.
            </p>
          </div>
        </div>
      </div>

      {/* RECORDS */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH AND FILTER */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Rejected Applications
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

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Parent OTP Status
              </span>
              <select
                value={otpFilter}
                onChange={(event) => {
                  setOtpFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              >
                <option value="All">All OTP Status</option>
                <option value="Verified">Verified</option>
                <option value="Pending">Pending</option>
                <option value="Expired">Expired</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Rejection Date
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
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Student",
                  "Request Details",
                  "Rejection Date",
                  "Parent OTP",
                  "Rejection Reason",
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
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.reason}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.destination}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {formatDateTime(item.rejectedDate)}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      By {item.rejectedBy}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={item.otpStatus} />
                  </td>

                  <td className="max-w-[220px] px-5 py-4">
                    <p className="line-clamp-2 text-[11px] leading-5 text-slate-600">
                      {item.rejectionReason}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      title="View details"
                      onClick={() => setSelectedRecord(item)}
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
                <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-700">
                  Rejected
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-[10px] text-slate-400">Reason</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.reason}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Destination</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.destination}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Rejected On</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(item.rejectedDate)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Parent OTP</p>
                  <div className="mt-1">
                    <StatusBadge status={item.otpStatus} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50 p-3">
                <p className="text-[10px] font-bold text-red-700">
                  Rejection Reason
                </p>
                <p className="mt-1 text-xs leading-5 text-red-700">
                  {item.rejectionReason}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(item)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Eye size={15} />
                View Full Details
              </button>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedRecords.length === 0 && (
          <div className="px-5 py-16 text-center">
            <ClipboardX size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No rejected records found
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-[#123C78]">
                  Rejected Outpass Details
                </h2>
                <p className="mt-1 text-[10px] text-slate-400">
                  {selectedRecord.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center gap-2">
                  <XCircle size={18} className="text-red-600" />
                  <p className="text-sm font-bold text-red-800">
                    Outpass Rejected
                  </p>
                </div>
                <p className="mt-2 text-xs leading-6 text-red-700">
                  {selectedRecord.rejectionReason}
                </p>
              </div>

              <DetailSection
                icon={UserRound}
                title="Student Information"
                items={[
                  ["Student Name", selectedRecord.student],
                  ["Roll Number", selectedRecord.rollNo],
                  ["Department", selectedRecord.department],
                  ["Academic Year", selectedRecord.year],
                  ["Phone", selectedRecord.phone],
                  ["Room", selectedRecord.room],
                  ["Hostel", selectedRecord.hostel],
                ]}
              />

              <DetailSection
                icon={FileText}
                title="Outpass Information"
                items={[
                  ["Request ID", selectedRecord.id],
                  ["Purpose", selectedRecord.reason],
                  ["Destination", selectedRecord.destination],
                  ["Request Date", formatDate(selectedRecord.requestDate)],
                  ["Departure", `${formatDate(selectedRecord.departureDate)} · ${selectedRecord.departureTime}`],
                  ["Expected Return", `${formatDate(selectedRecord.returnDate)} · ${selectedRecord.returnTime}`],
                ]}
              />

              <DetailSection
                icon={Phone}
                title="Parent Information"
                items={[
                  ["Parent Name", selectedRecord.parentName],
                  ["Parent Phone", selectedRecord.parentPhone],
                ]}
              />

              <DetailSection
                icon={ShieldCheck}
                title="Rejection Information"
                items={[
                  ["Decision By", selectedRecord.rejectedBy],
                  ["Rejected At", formatDateTime(selectedRecord.rejectedDate)],
                  ["Parent OTP Status", selectedRecord.otpStatus],
                ]}
              />
            </div>

            <div className="border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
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

export default CaretakerRejectedHistory;
