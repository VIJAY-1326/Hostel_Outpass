
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Download,
  X,
  CalendarDays,
  MapPin,
  UserRound,
  Phone,
  Building2,
  ShieldCheck,
  AlertTriangle,
  KeyRound,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";

const initialRequests = [
  {
    id: "OP-2026-101",
    student: "Rahul Kumar",
    rollNo: "22CSD101",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-204",
    phone: "9876543210",
    parentName: "Ramesh Kumar",
    parentPhone: "9876501234",
    reason: "Personal Work",
    destination: "Srikakulam",
    requestDate: "2026-12-02",
    departureDate: "2026-12-03",
    departureTime: "10:30",
    returnDate: "2026-12-03",
    returnTime: "18:00",
    status: "Pending",
    otpStatus: "Pending",
    priority: "Normal",
    description: "Going home for personal work.",
  },
  {
    id: "OP-2026-102",
    student: "Priya Sharma",
    rollNo: "22CSD115",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-108",
    phone: "9876543211",
    parentName: "Suresh Sharma",
    parentPhone: "9876501235",
    reason: "Medical",
    destination: "City Hospital",
    requestDate: "2026-12-02",
    departureDate: "2026-12-02",
    departureTime: "11:00",
    returnDate: "2026-12-02",
    returnTime: "14:00",
    status: "Pending",
    otpStatus: "Verified",
    priority: "High",
    description: "Medical appointment at the city hospital.",
  },
  {
    id: "OP-2026-103",
    student: "Arjun Reddy",
    rollNo: "23CSD022",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-305",
    phone: "9876543212",
    parentName: "Venkat Reddy",
    parentPhone: "9876501236",
    reason: "Family Function",
    destination: "Vizianagaram",
    requestDate: "2026-12-01",
    departureDate: "2026-12-03",
    departureTime: "12:00",
    returnDate: "2026-12-03",
    returnTime: "20:00",
    status: "Pending",
    otpStatus: "Pending",
    priority: "Normal",
    description: "Attending a family function.",
  },
  {
    id: "OP-2026-104",
    student: "Sneha Rao",
    rollNo: "22CSD087",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-112",
    phone: "9876543213",
    parentName: "Mohan Rao",
    parentPhone: "9876501237",
    reason: "Personal Work",
    destination: "Srikakulam",
    requestDate: "2026-12-01",
    departureDate: "2026-12-02",
    departureTime: "13:30",
    returnDate: "2026-12-02",
    returnTime: "19:00",
    status: "Approved",
    otpStatus: "Verified",
    priority: "Normal",
    description: "Personal work outside the hostel.",
  },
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
    requestDate: "2026-11-30",
    departureDate: "2026-12-02",
    departureTime: "09:00",
    returnDate: "2026-12-02",
    returnTime: "12:00",
    status: "Rejected",
    otpStatus: "Verified",
    priority: "High",
    description: "Medical consultation.",
    rejectionReason: "Additional approval required.",
  },
  {
    id: "OP-2026-106",
    student: "Ananya Devi",
    rollNo: "22CSD064",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-215",
    phone: "9876543215",
    parentName: "Ravi Devi",
    parentPhone: "9876501239",
    reason: "Family Function",
    destination: "Palasa",
    requestDate: "2026-12-01",
    departureDate: "2026-12-04",
    departureTime: "08:30",
    returnDate: "2026-12-04",
    returnTime: "19:00",
    status: "Pending",
    otpStatus: "Verified",
    priority: "Normal",
    description: "Attending a family event.",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Rejected: "bg-red-50 text-red-700 border-red-100",
};

const otpStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Verified: "bg-emerald-50 text-emerald-700",
  Expired: "bg-red-50 text-red-700",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold ${
        statusStyles[status] || "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function OtpBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
        otpStyles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status === "Verified" ? (
        <CheckCircle2 size={12} />
      ) : (
        <Clock size={12} />
      )}
      {status}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-[10px] text-slate-400">
            {description}
          </p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function formatDate(date) {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function downloadCSV(data) {
  const headers = [
    "Request ID",
    "Student",
    "Roll Number",
    "Hostel",
    "Room",
    "Reason",
    "Destination",
    "Departure Date",
    "Departure Time",
    "Return Date",
    "Return Time",
    "OTP Status",
    "Request Status",
  ];

  const rows = data.map((item) => [
    item.id,
    item.student,
    item.rollNo,
    item.hostel,
    item.room,
    item.reason,
    item.destination,
    item.departureDate,
    item.departureTime,
    item.returnDate,
    item.returnTime,
    item.otpStatus,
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
  link.download = "caretaker-outpass-requests.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function CaretakerOutpassRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [otpFilter, setOtpFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [page, setPage] = useState(1);
  const [actionRequest, setActionRequest] = useState(null);
  const [actionType, setActionType] = useState("");
  const [actionReason, setActionReason] = useState("");
  const [notice, setNotice] = useState("");
  const pageSize = 5;

  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.destination.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesOtp =
        otpFilter === "All" || item.otpStatus === otpFilter;

      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesOtp &&
        matchesPriority
      );
    });
  }, [requests, search, statusFilter, otpFilter, priorityFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / pageSize));

  const paginatedRequests = filteredRequests.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const stats = [
    {
      title: "Total Requests",
      value: requests.length,
      icon: ClipboardList,
      color: "bg-blue-50 text-blue-600",
      description: "Assigned hostel records",
    },
    {
      title: "Pending Requests",
      value: requests.filter((item) => item.status === "Pending").length,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
      description: "Awaiting review",
    },
    {
      title: "OTP Verified",
      value: requests.filter((item) => item.otpStatus === "Verified").length,
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
      description: "Parent confirmation complete",
    },
    {
      title: "Rejected Requests",
      value: requests.filter((item) => item.status === "Rejected").length,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
      description: "Rejected records",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setOtpFilter("All");
    setPriorityFilter("All");
    setPage(1);
  };

  const openAction = (request, type) => {
    if (type === "approve" && request.otpStatus !== "Verified") {
      setNotice("Parent OTP verification is required before approval.");
      return;
    }

    setActionRequest(request);
    setActionType(type);
    setActionReason("");
  };

  const confirmAction = () => {
    if (!actionRequest) return;

    if (actionType === "reject" && !actionReason.trim()) {
      setNotice("Please enter a rejection reason.");
      return;
    }

    setRequests((previous) =>
      previous.map((item) => {
        if (item.id !== actionRequest.id) return item;

        if (actionType === "approve") {
          return { ...item, status: "Approved" };
        }

        return {
          ...item,
          status: "Rejected",
          rejectionReason: actionReason.trim(),
        };
      })
    );

    setSelectedRequest(null);
    setActionRequest(null);
    setActionType("");
    setActionReason("");
    setNotice(
      actionType === "approve"
        ? "Request approved in demo mode."
        : "Request rejected in demo mode."
    );
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
            <ClipboardList size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              Outpass Requests
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Review and monitor outpass requests from assigned hostel students.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => downloadCSV(filteredRequests)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D2F61]"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* NOTICE */}
      {notice && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
          <div className="flex items-center gap-2">
            <AlertTriangle size={17} />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notice"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* DEMO NOTICE */}
      <div className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-xs font-bold text-amber-900">
            Frontend Demo Mode
          </p>
          <p className="mt-1 text-[11px] leading-5 text-amber-800">
            Requests shown here are sample records. Approval and rejection
            actions update only the current page state. Parent OTP delivery,
            verification and database synchronization are not connected yet.
          </p>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* WORKFLOW */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-800">
          Outpass Verification Workflow
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <WorkflowStep
            number="01"
            title="Student Request"
            description="Student submits an outpass application."
            icon={ClipboardList}
          />
          <WorkflowStep
            number="02"
            title="Parent OTP"
            description="Parent confirmation must be verified."
            icon={KeyRound}
          />
          <WorkflowStep
            number="03"
            title="Review"
            description="Authorized administration reviews the request."
            icon={ShieldCheck}
          />
        </div>
      </div>

      {/* REQUEST TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTERS */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                All Outpass Applications
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRequests.length} matching request(s)
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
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
                placeholder="Search student, roll number, ID..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <FilterSelect
              label="Request Status"
              value={statusFilter}
              onChange={(value) => {
                setStatusFilter(value);
                setPage(1);
              }}
              options={["All", "Pending", "Approved", "Rejected"]}
            />

            <FilterSelect
              label="Parent OTP"
              value={otpFilter}
              onChange={(value) => {
                setOtpFilter(value);
                setPage(1);
              }}
              options={["All", "Pending", "Verified", "Expired"]}
            />

            <FilterSelect
              label="Priority"
              value={priorityFilter}
              onChange={(value) => {
                setPriorityFilter(value);
                setPage(1);
              }}
              options={["All", "Normal", "High"]}
            />

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={15} />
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
                  "Student",
                  "Request Details",
                  "Departure",
                  "Parent OTP",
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
              {paginatedRequests.map((item) => (
                <tr
                  key={item.id}
                  className="transition hover:bg-slate-50/80"
                >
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
                    <p className="mt-1 text-[11px] text-slate-500">
                      {item.reason}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.destination}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {formatDate(item.departureDate)}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {item.departureTime}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <OtpBadge status={item.otpStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <ActionButton
                        icon={Eye}
                        title="View details"
                        onClick={() => setSelectedRequest(item)}
                      />

                      {item.status === "Pending" && (
                        <>
                          <ActionButton
                            icon={CheckCircle2}
                            title={
                              item.otpStatus === "Verified"
                                ? "Approve"
                                : "OTP verification required"
                            }
                            disabled={item.otpStatus !== "Verified"}
                            onClick={() => openAction(item, "approve")}
                            color="green"
                          />

                          <ActionButton
                            icon={XCircle}
                            title="Reject"
                            onClick={() => openAction(item, "reject")}
                            color="red"
                          />
                        </>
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
          {paginatedRequests.map((item) => (
            <div key={item.id} className="space-y-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {item.student}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {item.rollNo} · {item.id}
                  </p>
                </div>
                <StatusBadge status={item.status} />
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
                  <p className="text-[10px] text-slate-400">Departure</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(item.departureDate)} · {item.departureTime}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Parent OTP</p>
                  <div className="mt-1">
                    <OtpBadge status={item.otpStatus} />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(item)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Eye size={15} />
                  Details
                </button>

                {item.status === "Pending" && (
                  <>
                    <button
                      type="button"
                      disabled={item.otpStatus !== "Verified"}
                      onClick={() => openAction(item, "approve")}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      <CheckCircle2 size={15} />
                      Approve
                    </button>

                    <button
                      type="button"
                      onClick={() => openAction(item, "reject")}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                    >
                      <XCircle size={15} />
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedRequests.length === 0 && (
          <div className="px-5 py-16 text-center">
            <ClipboardList size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No requests found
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
            {filteredRequests.length === 0
              ? 0
              : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredRequests.length)}
            {" "}of {filteredRequests.length} requests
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

      {/* REQUEST DETAILS MODAL */}
      {selectedRequest && (
        <Modal onClose={() => setSelectedRequest(null)} title="Outpass Details">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                  Request ID
                </p>
                <p className="mt-1 text-sm font-bold text-[#123C78]">
                  {selectedRequest.id}
                </p>
              </div>
              <StatusBadge status={selectedRequest.status} />
            </div>

            <div>
              <ModalSectionTitle icon={UserRound} title="Student Information" />
              <DetailGrid
                items={[
                  ["Student Name", selectedRequest.student],
                  ["Roll Number", selectedRequest.rollNo],
                  ["Department", selectedRequest.department],
                  ["Academic Year", selectedRequest.year],
                  ["Hostel", selectedRequest.hostel],
                  ["Room", selectedRequest.room],
                  ["Phone", selectedRequest.phone],
                ]}
              />
            </div>

            <div>
              <ModalSectionTitle icon={CalendarDays} title="Outpass Information" />
              <DetailGrid
                items={[
                  ["Reason", selectedRequest.reason],
                  ["Destination", selectedRequest.destination],
                  ["Request Date", formatDate(selectedRequest.requestDate)],
                  ["Departure", `${formatDate(selectedRequest.departureDate)} · ${selectedRequest.departureTime}`],
                  ["Expected Return", `${formatDate(selectedRequest.returnDate)} · ${selectedRequest.returnTime}`],
                  ["Priority", selectedRequest.priority],
                ]}
              />
              <div className="mt-3 rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] font-semibold text-slate-500">
                  Student Description
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-700">
                  {selectedRequest.description}
                </p>
              </div>
            </div>

            <div>
              <ModalSectionTitle icon={Phone} title="Parent Information" />
              <DetailGrid
                items={[
                  ["Parent Name", selectedRequest.parentName],
                  ["Parent Phone", selectedRequest.parentPhone],
                ]}
              />
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <span className="text-xs font-semibold text-slate-600">
                  Parent OTP Status
                </span>
                <OtpBadge status={selectedRequest.otpStatus} />
              </div>
            </div>

            {selectedRequest.rejectionReason && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-3">
                <p className="text-xs font-bold text-red-700">
                  Rejection Reason
                </p>
                <p className="mt-1 text-xs text-red-600">
                  {selectedRequest.rejectionReason}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {selectedRequest.status === "Pending" && (
                <>
                  <button
                    type="button"
                    disabled={selectedRequest.otpStatus !== "Verified"}
                    onClick={() => openAction(selectedRequest, "approve")}
                    className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    Approve Request
                  </button>
                  <button
                    type="button"
                    onClick={() => openAction(selectedRequest, "reject")}
                    className="flex-1 rounded-xl bg-red-50 px-4 py-3 text-xs font-bold text-red-600 hover:bg-red-100"
                  >
                    Reject Request
                  </button>
                </>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* APPROVE / REJECT CONFIRMATION */}
      {actionRequest && (
        <Modal
          onClose={() => {
            setActionRequest(null);
            setActionReason("");
          }}
          title={actionType === "approve" ? "Approve Outpass" : "Reject Outpass"}
        >
          <div className="space-y-4">
            <div className={`rounded-xl p-4 ${
              actionType === "approve"
                ? "bg-emerald-50 text-emerald-800"
                : "bg-red-50 text-red-800"
            }`}>
              <p className="text-sm font-bold">
                {actionType === "approve"
                  ? "Confirm request approval?"
                  : "Confirm request rejection?"}
              </p>
              <p className="mt-1 text-xs leading-5">
                {actionRequest.student} · {actionRequest.id}
              </p>
            </div>

            {actionType === "approve" ? (
              <p className="text-xs leading-6 text-slate-500">
                Parent OTP has been verified. This demo action changes the
                request status locally. Final approval and QR generation
                require the authorized hostel administration workflow.
              </p>
            ) : (
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-700">
                  Rejection Reason *
                </label>
                <textarea
                  value={actionReason}
                  onChange={(e) => setActionReason(e.target.value)}
                  rows={4}
                  placeholder="Enter the reason for rejection..."
                  className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setActionRequest(null);
                  setActionReason("");
                }}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmAction}
                className={`flex-1 rounded-xl px-4 py-3 text-xs font-bold text-white ${
                  actionType === "approve"
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Confirm {actionType === "approve" ? "Approval" : "Rejection"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function WorkflowStep({ number, title, description, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
        <Icon size={19} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-[#416FB5]">
          STEP {number}
        </p>
        <h3 className="mt-1 text-xs font-bold text-slate-800">
          {title}
        </h3>
        <p className="mt-1 text-[11px] leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="min-w-0">
      <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ActionButton({
  icon: Icon,
  title,
  onClick,
  color = "blue",
  disabled = false,
}) {
  const styles = {
    blue: "hover:bg-blue-50 hover:text-blue-700",
    green: "hover:bg-emerald-50 hover:text-emerald-700",
    red: "hover:bg-red-50 hover:text-red-700",
  };

  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg p-2 text-slate-400 transition ${styles[color]} disabled:cursor-not-allowed disabled:opacity-30`}
    >
      <Icon size={16} />
    </button>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
          <h2 className="text-base font-bold text-[#123C78]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function ModalSectionTitle({ icon: Icon, title }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon size={16} className="text-[#416FB5]" />
      <h3 className="text-xs font-bold text-slate-800">{title}</h3>
    </div>
  );
}

function DetailGrid({ items }) {
  return (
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
  );
}

export default CaretakerOutpassRequests;
