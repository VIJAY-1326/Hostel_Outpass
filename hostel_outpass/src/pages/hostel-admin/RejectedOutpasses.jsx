
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  X,
  XCircle,
  AlertCircle,
  Users,
  ClipboardX,
  CalendarDays,
  MapPin,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  FileX2,
  MessageSquare,
  Clock,
  Ban,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

const initialRejected = [
  {
    id: "OP-2026-013",
    student: "Rohit Kumar",
    rollNo: "22CS121",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - A",
    room: "A-204",
    phone: "9876543230",
    parentPhone: "9876543231",
    type: "Home Visit",
    destination: "Visakhapatnam",
    reason: "Family function",
    fromDate: "2026-12-02",
    toDate: "2026-12-03",
    departure: "09:00 AM",
    returnTime: "07:00 PM",
    rejectedAt: "2026-12-01T10:30:00",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Parent OTP verification was not completed.",
    priority: "High",
    otpStatus: "Not Verified",
  },
  {
    id: "OP-2026-014",
    student: "Ananya Sharma",
    rollNo: "22CS125",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - A",
    room: "A-105",
    phone: "9876543232",
    parentPhone: "9876543233",
    type: "Personal Work",
    destination: "Srikakulam",
    reason: "Personal work",
    fromDate: "2026-12-03",
    toDate: "2026-12-03",
    departure: "10:00 AM",
    returnTime: "05:00 PM",
    rejectedAt: "2026-12-01T11:15:00",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Insufficient details about the destination and purpose.",
    priority: "Medium",
    otpStatus: "Verified",
  },
  {
    id: "OP-2026-015",
    student: "Karthik Rao",
    rollNo: "22CS130",
    department: "Computer Science",
    year: "2nd Year",
    hostel: "Boys Hostel - B",
    room: "B-110",
    phone: "9876543234",
    parentPhone: "9876543235",
    type: "Personal Work",
    destination: "Rajam",
    reason: "Personal work",
    fromDate: "2026-11-30",
    toDate: "2026-11-30",
    departure: "11:00 AM",
    returnTime: "06:00 PM",
    rejectedAt: "2026-11-29T14:20:00",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Requested outpass date conflicts with hostel restrictions.",
    priority: "Low",
    otpStatus: "Verified",
  },
  {
    id: "OP-2026-016",
    student: "Divya Lakshmi",
    rollNo: "22CS138",
    department: "Data Science",
    year: "2nd Year",
    hostel: "Girls Hostel - B",
    room: "B-215",
    phone: "9876543236",
    parentPhone: "9876543237",
    type: "Medical",
    destination: "City Hospital",
    reason: "Medical consultation",
    fromDate: "2026-12-04",
    toDate: "2026-12-04",
    departure: "09:00 AM",
    returnTime: "01:00 PM",
    rejectedAt: "2026-12-01T12:45:00",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Supporting medical document was not provided.",
    priority: "High",
    otpStatus: "Verified",
  },
  {
    id: "OP-2026-017",
    student: "Suresh Kumar",
    rollNo: "22CS142",
    department: "Information Technology",
    year: "2nd Year",
    hostel: "Boys Hostel - A",
    room: "A-302",
    phone: "9876543238",
    parentPhone: "9876543239",
    type: "Home Visit",
    destination: "Vizianagaram",
    reason: "Weekend home visit",
    fromDate: "2026-11-27",
    toDate: "2026-11-28",
    departure: "08:00 AM",
    returnTime: "08:00 PM",
    rejectedAt: "2026-11-26T09:30:00",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Return schedule was not clearly specified.",
    priority: "Medium",
    otpStatus: "Not Verified",
  },
  {
    id: "OP-2026-018",
    student: "Pooja Reddy",
    rollNo: "22CS148",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - A",
    room: "A-220",
    phone: "9876543240",
    parentPhone: "9876543241",
    type: "Medical",
    destination: "Srikakulam Hospital",
    reason: "Medical checkup",
    fromDate: "2026-12-05",
    toDate: "2026-12-05",
    departure: "10:00 AM",
    returnTime: "02:00 PM",
    rejectedAt: "2026-12-01T15:10:00",
    rejectedBy: "Hostel Admin",
    rejectionReason: "Additional clarification is required for this request.",
    priority: "Low",
    otpStatus: "Verified",
  },
];

const priorityStyles = {
  High: "bg-rose-50 text-rose-700 border-rose-100",
  Medium: "bg-amber-50 text-amber-700 border-amber-100",
  Low: "bg-slate-100 text-slate-600 border-slate-200",
};

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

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

function StatusBadge({ children, color = "red" }) {
  const styles = {
    red: "bg-rose-50 text-rose-700 border-rose-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    gray: "bg-slate-100 text-slate-600 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[color]}`}
    >
      {children}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    red: "bg-rose-50 text-rose-600",
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    violet: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${colors[color]}`}
        >
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon size={17} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

export default function RejectedOutpasses() {
  const [requests, setRequests] = useState(initialRejected);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [otpFilter, setOtpFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");

  const pageSize = 5;

  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.student.toLowerCase().includes(query) ||
        item.rollNo.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query) ||
        item.rejectionReason.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;

      const matchesType = typeFilter === "All" || item.type === typeFilter;

      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;

      const matchesOtp = otpFilter === "All" || item.otpStatus === otpFilter;

      return (
        matchesSearch &&
        matchesHostel &&
        matchesType &&
        matchesPriority &&
        matchesOtp
      );
    });
  }, [requests, search, hostelFilter, typeFilter, priorityFilter, otpFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedRequests = filteredRequests.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const stats = {
    total: requests.length,
    high: requests.filter((item) => item.priority === "High").length,
    otpPending: requests.filter(
      (item) => item.otpStatus === "Not Verified"
    ).length,
    medical: requests.filter((item) => item.type === "Medical").length,
  };

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const resetFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setTypeFilter("All");
    setPriorityFilter("All");
    setOtpFilter("All");
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Room",
      "Type",
      "Destination",
      "From Date",
      "To Date",
      "Rejected At",
      "Rejected By",
      "Rejection Reason",
      "Priority",
      "OTP Status",
    ];

    const rows = filteredRequests.map((item) => [
      item.id,
      item.student,
      item.rollNo,
      item.hostel,
      item.room,
      item.type,
      item.destination,
      item.fromDate,
      item.toDate,
      formatDateTime(item.rejectedAt),
      item.rejectedBy,
      item.rejectionReason,
      item.priority,
      item.otpStatus,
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
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "rejected-outpasses.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    hostelFilter !== "All",
    typeFilter !== "All",
    priorityFilter !== "All",
    otpFilter !== "All",
  ].filter(Boolean).length;

  const requestReview = (item) => {
    setRequests((previous) =>
      previous.filter((request) => request.id !== item.id)
    );

    setSelectedRequest(null);
    showMessage(
      `${item.id} moved out of this rejected list for review (demo only).`
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-rose-600">
              <FileX2 size={15} />
              Outpass Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rejected Outpasses
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Review rejected requests and their rejection reasons.
            </p>
          </div>

          <button
            type="button"
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Download size={17} />
            Export CSV
          </button>
        </header>

        {/* INFO NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-600" />
          <div>
            <p className="text-sm font-semibold text-rose-900">
              Rejected request records
            </p>
            <p className="mt-1 text-xs leading-5 text-rose-700">
              These are sample records for frontend demonstration. Review
              actions currently update local page state only.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Rejected"
            value={stats.total}
            description="All rejected applications"
            icon={ClipboardX}
            color="red"
          />

          <StatCard
            title="High Priority"
            value={stats.high}
            description="Requests needing attention"
            icon={AlertCircle}
            color="amber"
          />

          <StatCard
            title="OTP Not Verified"
            value={stats.otpPending}
            description="Parent verification incomplete"
            icon={Clock}
            color="violet"
          />

          <StatCard
            title="Medical Requests"
            value={stats.medical}
            description="Rejected medical applications"
            icon={Users}
            color="blue"
          />
        </section>

        {/* MESSAGE */}

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            <CheckCircle2 size={17} />
            {message}
          </div>
        )}

        {/* SEARCH AND FILTER */}

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search student, outpass ID, roll number or reason..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  showFilters || activeFilterCount
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Filter size={17} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Hostel
                </label>
                <select
                  value={hostelFilter}
                  onChange={(event) => {
                    setHostelFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Hostels</option>
                  <option value="Boys Hostel - A">Boys Hostel - A</option>
                  <option value="Boys Hostel - B">Boys Hostel - B</option>
                  <option value="Girls Hostel - A">Girls Hostel - A</option>
                  <option value="Girls Hostel - B">Girls Hostel - B</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Outpass Type
                </label>
                <select
                  value={typeFilter}
                  onChange={(event) => {
                    setTypeFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="Home Visit">Home Visit</option>
                  <option value="Personal Work">Personal Work</option>
                  <option value="Medical">Medical</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Priority
                </label>
                <select
                  value={priorityFilter}
                  onChange={(event) => {
                    setPriorityFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Parent OTP
                </label>
                <select
                  value={otpFilter}
                  onChange={(event) => {
                    setOtpFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All OTP Statuses</option>
                  <option value="Verified">Verified</option>
                  <option value="Not Verified">Not Verified</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* REJECTED REQUESTS */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Rejected Applications
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Requests rejected by hostel administration.
              </p>
            </div>

            <span className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
              {filteredRequests.length} Records
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Outpass ID</th>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Rejected On</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">OTP Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRequests.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-sm font-bold text-rose-700">
                          {item.student
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {item.student}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.rollNo} · {item.hostel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-blue-700">
                        {item.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.type}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {item.destination}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatDate(item.fromDate)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(item.rejectedAt.slice(0, 10))}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {new Date(item.rejectedAt).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${priorityStyles[item.priority]}`}
                      >
                        {item.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {item.otpStatus === "Verified" ? (
                        <StatusBadge color="green">
                          <CheckCircle2 size={13} /> Verified
                        </StatusBadge>
                      ) : (
                        <StatusBadge color="amber">
                          <Clock size={13} /> Not Verified
                        </StatusBadge>
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedRequest(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedRequests.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 p-4 transition-all duration-300 hover:border-rose-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-sm font-bold text-rose-700">
                      {item.student
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {item.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.rollNo}
                      </p>
                    </div>
                  </div>

                  <StatusBadge color="red">
                    <XCircle size={13} /> Rejected
                  </StatusBadge>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Outpass ID</p>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {item.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Destination</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {item.destination}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Rejected On</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {formatDate(item.rejectedAt.slice(0, 10))}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Priority</p>
                    <span
                      className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${priorityStyles[item.priority]}`}
                    >
                      {item.priority}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  {item.otpStatus === "Verified" ? (
                    <StatusBadge color="green">
                      <CheckCircle2 size={13} /> OTP Verified
                    </StatusBadge>
                  ) : (
                    <StatusBadge color="amber">
                      <Clock size={13} /> OTP Pending
                    </StatusBadge>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedRequest(item)}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Eye size={14} /> Details
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedRequests.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <FileX2 size={27} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No rejected outpasses found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter options.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* PAGINATION */}

          {filteredRequests.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <strong className="text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-800">
                  {Math.min(safePage * pageSize, filteredRequests.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {filteredRequests.length}
                </strong>{" "}
                records
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() =>
                    setPage((previous) => Math.max(1, previous - 1))
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={17} />
                </button>

                <span className="px-2 text-sm font-semibold text-slate-700">
                  {safePage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setPage((previous) =>
                      Math.min(totalPages, previous + 1)
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>

        <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Rejected Outpasses
        </footer>
      </div>

      {/* DETAILS MODAL */}

      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRequest(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rejected-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">
                  Rejected Application
                </p>
                <h2
                  id="rejected-modal-title"
                  className="mt-1 text-lg font-bold text-slate-900"
                >
                  {selectedRequest.id}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-rose-50 p-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {selectedRequest.student}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRequest.rollNo} · {selectedRequest.department}
                  </p>
                </div>

                <StatusBadge color="red">
                  <XCircle size={13} /> Rejected
                </StatusBadge>
              </div>

              <section>
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={User}
                    label="Student Name"
                    value={selectedRequest.student}
                  />
                  <DetailItem
                    icon={ClipboardX}
                    label="Roll Number"
                    value={selectedRequest.rollNo}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Hostel / Room"
                    value={`${selectedRequest.hostel} · ${selectedRequest.room}`}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Student Phone"
                    value={selectedRequest.phone}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Parent Phone"
                    value={selectedRequest.parentPhone}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Outpass Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={CalendarDays}
                    label="Outpass Type"
                    value={selectedRequest.type}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Destination"
                    value={selectedRequest.destination}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Departure Date"
                    value={formatDate(selectedRequest.fromDate)}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Return Date"
                    value={formatDate(selectedRequest.toDate)}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Departure Time"
                    value={selectedRequest.departure}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Expected Return"
                    value={selectedRequest.returnTime}
                  />
                </div>
              </section>

              {/* REJECTION INFORMATION */}

              <section className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} className="text-rose-600" />
                  <h3 className="text-sm font-bold text-rose-900">
                    Rejection Information
                  </h3>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-rose-600">Rejected By</p>
                    <p className="mt-1 text-sm font-semibold text-rose-900">
                      {selectedRequest.rejectedBy}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-rose-600">Rejected On</p>
                    <p className="mt-1 text-sm font-semibold text-rose-900">
                      {formatDateTime(selectedRequest.rejectedAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-rose-600">Priority</p>
                    <span
                      className={`mt-1 inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${priorityStyles[selectedRequest.priority]}`}
                    >
                      {selectedRequest.priority}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-rose-600">Parent OTP Status</p>
                    <p className="mt-1 text-sm font-semibold text-rose-900">
                      {selectedRequest.otpStatus}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-rose-200 bg-white p-3">
                  <p className="text-xs font-semibold text-rose-600">
                    Reason for Rejection
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {selectedRequest.rejectionReason}
                  </p>
                </div>
              </section>

              <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-amber-600"
                />
                <p className="text-xs leading-5 text-amber-800">
                  A rejected request cannot be treated as approved. Any
                  reconsideration should follow your institution's approval
                  workflow.
                </p>
              </div>

              <button
                type="button"
                onClick={() => requestReview(selectedRequest)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
              >
                <RefreshCw size={17} />
                Move Out of Rejected List for Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
