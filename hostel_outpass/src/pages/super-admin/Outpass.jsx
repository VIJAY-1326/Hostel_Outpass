
import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  CalendarDays,
  MapPin,
  User,
  Phone,
  QrCode,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const initialOutpasses = [
  {
    id: "OP-2026-001",
    studentName: "Rahul Kumar",
    rollNumber: "23CSD101",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block A",
    room: "A-204",
    type: "Home Visit",
    reason: "Visiting family for a personal occasion.",
    destination: "Visakhapatnam",
    departure: "2026-12-02T09:00",
    returnTime: "2026-12-02T18:00",
    parentName: "Ramesh Kumar",
    parentPhone: "9876543210",
    otpStatus: "Verified",
    status: "Pending",
    appliedAt: "2026-12-01T09:30",
    approvedBy: "",
    qrCode: "",
  },
  {
    id: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "23CSD102",
    department: "CSD",
    year: "3rd Year",
    hostel: "Girls Block C",
    room: "C-105",
    type: "Medical",
    reason: "Hospital appointment for a medical checkup.",
    destination: "Srikakulam",
    departure: "2026-12-02T10:00",
    returnTime: "2026-12-02T16:00",
    parentName: "Suresh Sharma",
    parentPhone: "9876543211",
    otpStatus: "Verified",
    status: "Approved",
    appliedAt: "2026-12-01T08:15",
    approvedBy: "Hostel Admin",
    qrCode: "QR-OP-002",
  },
  {
    id: "OP-2026-003",
    studentName: "Arjun Reddy",
    rollNumber: "23CSD103",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block B",
    room: "B-302",
    type: "Personal",
    reason: "Need to visit a nearby bank.",
    destination: "Tekkali",
    departure: "2026-12-02T11:00",
    returnTime: "2026-12-02T14:00",
    parentName: "Venkat Reddy",
    parentPhone: "9876543212",
    otpStatus: "Pending",
    status: "Pending",
    appliedAt: "2026-12-01T10:20",
    approvedBy: "",
    qrCode: "",
  },
  {
    id: "OP-2026-004",
    studentName: "Sneha Rao",
    rollNumber: "23CSD104",
    department: "CSD",
    year: "3rd Year",
    hostel: "Girls Block C",
    room: "C-210",
    type: "Home Visit",
    reason: "Family function at home.",
    destination: "Vizianagaram",
    departure: "2026-11-30T08:00",
    returnTime: "2026-11-30T20:00",
    parentName: "Rao Kumar",
    parentPhone: "9876543213",
    otpStatus: "Verified",
    status: "Rejected",
    appliedAt: "2026-11-29T15:10",
    approvedBy: "Hostel Admin",
    qrCode: "",
  },
  {
    id: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "23CSD105",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block A",
    room: "A-110",
    type: "Emergency",
    reason: "Urgent family emergency.",
    destination: "Palasa",
    departure: "2026-12-01T12:00",
    returnTime: "2026-12-01T19:00",
    parentName: "Mohan Kumar",
    parentPhone: "9876543214",
    otpStatus: "Verified",
    status: "Completed",
    appliedAt: "2026-12-01T08:00",
    approvedBy: "Caretaker",
    qrCode: "QR-OP-005",
  },
  {
    id: "OP-2026-006",
    studentName: "Divya Lakshmi",
    rollNumber: "23CSD106",
    department: "CSD",
    year: "3rd Year",
    hostel: "Girls Block C",
    room: "C-115",
    type: "Personal",
    reason: "Personal work outside campus.",
    destination: "Srikakulam",
    departure: "2026-12-03T09:00",
    returnTime: "2026-12-03T17:00",
    parentName: "Ravi Kumar",
    parentPhone: "9876543215",
    otpStatus: "Verified",
    status: "Pending",
    appliedAt: "2026-12-01T11:00",
    approvedBy: "",
    qrCode: "",
  },
  {
    id: "OP-2026-007",
    studentName: "Sai Teja",
    rollNumber: "23CSD107",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block B",
    room: "B-105",
    type: "Medical",
    reason: "Dental appointment.",
    destination: "Narasannapeta",
    departure: "2026-12-02T08:30",
    returnTime: "2026-12-02T13:00",
    parentName: "Srinivas",
    parentPhone: "9876543216",
    otpStatus: "Verified",
    status: "Approved",
    appliedAt: "2026-12-01T07:45",
    approvedBy: "Hostel Admin",
    qrCode: "QR-OP-007",
  },
];

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", {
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

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
  Completed: "bg-blue-50 text-blue-700",
};

export default function Outpass() {
  const [outpasses, setOutpasses] = useState(initialOutpasses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [otpFilter, setOtpFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [modal, setModal] = useState("");
  const [selectedOutpass, setSelectedOutpass] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [actionError, setActionError] = useState("");

  const total = outpasses.length;
  const pending = outpasses.filter((o) => o.status === "Pending").length;
  const approved = outpasses.filter((o) => o.status === "Approved").length;
  const rejected = outpasses.filter((o) => o.status === "Rejected").length;
  const completed = outpasses.filter((o) => o.status === "Completed").length;

  const filteredOutpasses = useMemo(() => {
    return outpasses.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.studentName.toLowerCase().includes(searchText) ||
        item.rollNumber.toLowerCase().includes(searchText) ||
        item.hostel.toLowerCase().includes(searchText) ||
        item.destination.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesOtp =
        otpFilter === "All" || item.otpStatus === otpFilter;

      const matchesDate =
        !dateFilter || item.departure.slice(0, 10) === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesOtp &&
        matchesDate
      );
    });
  }, [outpasses, search, statusFilter, typeFilter, otpFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOutpasses.length / pageSize)
  );

  const paginatedOutpasses = filteredOutpasses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setOtpFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  };

  const openDetails = (item) => {
    setSelectedOutpass(item);
    setModal("view");
  };

  const openReject = (item) => {
    setSelectedOutpass(item);
    setRejectionReason("");
    setActionError("");
    setModal("reject");
  };

  const approveOutpass = (item) => {
    if (item.otpStatus !== "Verified") {
      setSelectedOutpass(item);
      setActionError("Parent OTP must be verified before approval.");
      setModal("approval-error");
      return;
    }

    setOutpasses((prev) =>
      prev.map((o) =>
        o.id === item.id
          ? {
              ...o,
              status: "Approved",
              approvedBy: "Super Admin",
              qrCode: `QR-${item.id}`,
            }
          : o
      )
    );

    setModal("");
    setSelectedOutpass(null);
  };

  const rejectOutpass = (e) => {
    e.preventDefault();

    if (!rejectionReason.trim()) {
      setActionError("Please enter a rejection reason.");
      return;
    }

    setOutpasses((prev) =>
      prev.map((o) =>
        o.id === selectedOutpass.id
          ? {
              ...o,
              status: "Rejected",
              approvedBy: "Super Admin",
              rejectionReason: rejectionReason.trim(),
            }
          : o
      )
    );

    setModal("");
    setSelectedOutpass(null);
    setRejectionReason("");
    setActionError("");
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Department",
      "Year",
      "Hostel",
      "Room",
      "Type",
      "Reason",
      "Destination",
      "Departure",
      "Return",
      "Parent Name",
      "Parent Phone",
      "OTP Status",
      "Status",
      "Approved By",
      "QR Code",
    ];

    const rows = filteredOutpasses.map((o) => [
      o.id,
      o.studentName,
      o.rollNumber,
      o.department,
      o.year,
      o.hostel,
      o.room,
      o.type,
      o.reason,
      o.destination,
      o.departure,
      o.returnTime,
      o.parentName,
      o.parentPhone,
      o.otpStatus,
      o.status,
      o.approvedBy,
      o.qrCode,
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
    link.download = "all-outpasses.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const StatCard = ({ title, value, icon: Icon, color, description }) => (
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
    setSelectedOutpass(null);
    setActionError("");
    setRejectionReason("");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FileText size={16} />
            <span>Super Admin</span>
            <span>/</span>
            <span>All Outpasses</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            All Outpass Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage student outpass requests across all hostels.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
        >
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Demo Notice */}
      <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        This page uses demo records. Approval and rejection actions update
        only the current page state and do not send notifications or generate
        real QR codes.
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Outpasses"
          value={total}
          description="All recorded requests"
          icon={FileText}
          color="bg-blue-50 text-blue-700"
        />
        <StatCard
          title="Pending"
          value={pending}
          description="Awaiting action"
          icon={Clock}
          color="bg-amber-50 text-amber-700"
        />
        <StatCard
          title="Approved"
          value={approved}
          description="Approved requests"
          icon={CheckCircle2}
          color="bg-green-50 text-green-700"
        />
        <StatCard
          title="Rejected"
          value={rejected}
          description="Rejected requests"
          icon={XCircle}
          color="bg-red-50 text-red-700"
        />
        <StatCard
          title="Completed"
          value={completed}
          description="Returned to hostel"
          icon={ShieldCheck}
          color="bg-indigo-50 text-indigo-700"
        />
      </div>

      {/* Workflow Summary */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-800">
          Outpass Workflow Overview
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Request Submitted",
              description: "Student applies for an outpass.",
              icon: FileText,
              color: "bg-blue-50 text-blue-700",
            },
            {
              title: "Parent OTP",
              description: "Parent verification is required.",
              icon: ShieldCheck,
              color: "bg-amber-50 text-amber-700",
            },
            {
              title: "Approval",
              description: "Authorized staff reviews the request.",
              icon: CheckCircle2,
              color: "bg-green-50 text-green-700",
            },
            {
              title: "Gate Verification",
              description: "QR is checked at exit and entry.",
              icon: QrCode,
              color: "bg-indigo-50 text-indigo-700",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="flex items-start gap-3 rounded-lg border border-slate-100 p-4"
            >
              <div className={`rounded-lg p-2.5 ${step.color}`}>
                <step.icon size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {step.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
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
              placeholder="Search ID, student, roll number..."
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
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All Types</option>
            <option value="Home Visit">Home Visit</option>
            <option value="Medical">Medical</option>
            <option value="Personal">Personal</option>
            <option value="Emergency">Emergency</option>
          </select>

          <select
            value={otpFilter}
            onChange={(e) => {
              setOtpFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="All">All OTP Status</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            <label className="text-sm text-slate-500">
              Departure Date:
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

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Outpass Records
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Complete list of student outpass applications.
            </p>
          </div>
          <span className="text-sm text-slate-500">
            {filteredOutpasses.length} records found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Outpass / Student</th>
                <th className="px-5 py-4 font-semibold">Hostel</th>
                <th className="px-5 py-4 font-semibold">Outpass Type</th>
                <th className="px-5 py-4 font-semibold">Departure</th>
                <th className="px-5 py-4 font-semibold">Return</th>
                <th className="px-5 py-4 font-semibold">Parent OTP</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedOutpasses.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#123C78]">
                      {item.id}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {item.studentName}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.rollNumber}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {item.hostel}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Room {item.room}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {item.type}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {formatDate(item.departure)}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(item.departure).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {formatDate(item.returnTime)}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(item.returnTime).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.otpStatus === "Verified"
                          ? "bg-green-50 text-green-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.otpStatus}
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

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => openDetails(item)}
                        title="View Details"
                        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={17} />
                      </button>

                      {item.status === "Pending" && (
                        <>
                          <button
                            onClick={() => approveOutpass(item)}
                            title="Approve"
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                          >
                            <CheckCircle2 size={17} />
                          </button>

                          <button
                            onClick={() => openReject(item)}
                            title="Reject"
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                          >
                            <XCircle size={17} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedOutpasses.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <FileText
                      size={32}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="font-medium text-slate-600">
                      No outpass records found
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
              {filteredOutpasses.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
              {" - "}
              {Math.min(currentPage * pageSize, filteredOutpasses.length)} of{" "}
              {filteredOutpasses.length}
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

      {/* View Details Modal */}
      {modal === "view" && selectedOutpass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Outpass Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Request ID: {selectedOutpass.id}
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
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
                <div>
                  <p className="text-xs text-slate-500">Current Status</p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[selectedOutpass.status]
                    }`}
                  >
                    {selectedOutpass.status}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Parent OTP</p>
                  <span className="mt-2 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                    {selectedOutpass.otpStatus}
                  </span>
                </div>
              </div>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                  <User size={17} className="text-[#123C78]" />
                  Student Information
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Student Name", selectedOutpass.studentName],
                    ["Roll Number", selectedOutpass.rollNumber],
                    ["Department", selectedOutpass.department],
                    ["Academic Year", selectedOutpass.year],
                    ["Hostel", selectedOutpass.hostel],
                    ["Room Number", selectedOutpass.room],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg border border-slate-100 p-3">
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
                  Outpass Information
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Outpass Type", selectedOutpass.type],
                    ["Destination", selectedOutpass.destination],
                    ["Departure", formatDateTime(selectedOutpass.departure)],
                    ["Expected Return", formatDateTime(selectedOutpass.returnTime)],
                    ["Applied At", formatDateTime(selectedOutpass.appliedAt)],
                    ["Reviewed By", selectedOutpass.approvedBy || "Not Reviewed"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg border border-slate-100 p-3">
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-slate-100 p-3">
                  <p className="text-xs text-slate-400">Reason</p>
                  <p className="mt-1 text-sm text-slate-700">
                    {selectedOutpass.reason}
                  </p>
                </div>

                {selectedOutpass.rejectionReason && (
                  <div className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3">
                    <p className="text-xs font-medium text-red-600">
                      Rejection Reason
                    </p>
                    <p className="mt-1 text-sm text-red-700">
                      {selectedOutpass.rejectionReason}
                    </p>
                  </div>
                )}
              </section>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                  <Phone size={17} className="text-[#123C78]" />
                  Parent Information
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-100 p-3">
                    <p className="text-xs text-slate-400">Parent Name</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {selectedOutpass.parentName}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-100 p-3">
                    <p className="text-xs text-slate-400">Parent Phone</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {selectedOutpass.parentPhone}
                    </p>
                  </div>
                </div>
              </section>

              {selectedOutpass.qrCode && (
                <div className="flex items-center gap-3 rounded-lg border border-green-100 bg-green-50 p-4">
                  <QrCode size={24} className="text-green-700" />
                  <div>
                    <p className="text-sm font-semibold text-green-800">
                      QR Reference Available
                    </p>
                    <p className="mt-1 text-xs text-green-700">
                      {selectedOutpass.qrCode}
                    </p>
                  </div>
                </div>
              )}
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

      {/* Reject Modal */}
      {modal === "reject" && selectedOutpass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={rejectOutpass}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Reject Outpass
              </h2>
              <button type="button" onClick={closeModal}>
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <p className="mb-4 text-sm text-slate-500">
              You are rejecting request{" "}
              <strong>{selectedOutpass.id}</strong> for{" "}
              <strong>{selectedOutpass.studentName}</strong>.
            </p>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Rejection Reason *
            </label>

            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              rows={4}
              placeholder="Enter reason for rejection..."
              className={inputClass}
            />

            {actionError && (
              <p className="mt-2 text-sm text-red-600">{actionError}</p>
            )}

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Confirm Rejection
              </button>
            </div>
          </form>
        </div>
      )}

      {/* OTP Verification Warning */}
      {modal === "approval-error" && selectedOutpass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <AlertCircle size={25} />
            </div>

            <h2 className="text-center text-lg font-bold text-slate-800">
              OTP Verification Required
            </h2>

            <p className="mt-2 text-center text-sm text-slate-500">
              {actionError}
            </p>

            <p className="mt-2 text-center text-xs text-slate-400">
              Request ID: {selectedOutpass.id}
            </p>

            <button
              onClick={closeModal}
              className="mt-6 w-full rounded-lg bg-[#123C78] py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
