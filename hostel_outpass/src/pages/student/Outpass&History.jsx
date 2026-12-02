
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  History,
  CheckCircle2,
  Clock3,
  XCircle,
  CalendarDays,
  MapPin,
  Eye,
  X,
  FileText,
  ShieldCheck,
  UserCheck,
  Ban,
  AlertCircle,
  Download,
  RotateCcw,
} from "lucide-react";

const historyData = [
  {
    id: "OP-2026-1042",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    departureDate: "2026-12-02",
    departureTime: "10:00 AM",
    returnDate: "2026-12-02",
    returnTime: "06:00 PM",
    status: "Approved",
    parentStatus: "Verified",
    adminStatus: "Approved",
    submittedAt: "02 Dec 2026, 08:30 AM",
    approvedAt: "02 Dec 2026, 09:15 AM",
    notes: "Personal work in the city.",
  },
  {
    id: "OP-2026-1041",
    destination: "Srikakulam",
    reason: "Family Function",
    departureDate: "2026-12-03",
    departureTime: "09:00 AM",
    returnDate: "2026-12-03",
    returnTime: "07:00 PM",
    status: "Pending",
    parentStatus: "Pending",
    adminStatus: "Waiting",
    submittedAt: "02 Dec 2026, 09:45 AM",
    approvedAt: "-",
    notes: "Attending a family function.",
  },
  {
    id: "OP-2026-1038",
    destination: "Tekkali",
    reason: "Medical Appointment",
    departureDate: "2026-11-28",
    departureTime: "11:00 AM",
    returnDate: "2026-11-28",
    returnTime: "04:00 PM",
    status: "Completed",
    parentStatus: "Verified",
    adminStatus: "Approved",
    submittedAt: "27 Nov 2026, 02:15 PM",
    approvedAt: "27 Nov 2026, 05:30 PM",
    notes: "Medical consultation.",
    exitAt: "28 Nov 2026, 10:45 AM",
    entryAt: "28 Nov 2026, 03:40 PM",
  },
  {
    id: "OP-2026-1037",
    destination: "Palasa",
    reason: "Home Visit",
    departureDate: "2026-11-25",
    departureTime: "08:00 AM",
    returnDate: "2026-11-25",
    returnTime: "08:00 PM",
    status: "Rejected",
    parentStatus: "Verified",
    adminStatus: "Rejected",
    submittedAt: "24 Nov 2026, 10:20 AM",
    approvedAt: "-",
    rejectionReason: "Please provide additional supporting information.",
    notes: "Visiting home.",
  },
  {
    id: "OP-2026-1032",
    destination: "Srikakulam",
    reason: "Shopping",
    departureDate: "2026-11-20",
    departureTime: "02:00 PM",
    returnDate: "2026-11-20",
    returnTime: "06:00 PM",
    status: "Cancelled",
    parentStatus: "Not Required",
    adminStatus: "Not Processed",
    submittedAt: "19 Nov 2026, 04:10 PM",
    approvedAt: "-",
    notes: "Cancelled by student.",
  },
  {
    id: "OP-2026-1028",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    departureDate: "2026-11-15",
    departureTime: "09:00 AM",
    returnDate: "2026-11-15",
    returnTime: "07:00 PM",
    status: "Expired",
    parentStatus: "Verified",
    adminStatus: "Approved",
    submittedAt: "14 Nov 2026, 11:00 AM",
    approvedAt: "14 Nov 2026, 01:30 PM",
    notes: "Approved pass expired without gate usage.",
  },
];

const statusConfig = {
  Pending: {
    style: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock3,
  },
  Approved: {
    style: "bg-green-50 text-green-700 border-green-200",
    icon: CheckCircle2,
  },
  Completed: {
    style: "bg-blue-50 text-blue-700 border-blue-200",
    icon: ShieldCheck,
  },
  Rejected: {
    style: "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
  },
  Cancelled: {
    style: "bg-slate-100 text-slate-600 border-slate-200",
    icon: Ban,
  },
  Expired: {
    style: "bg-orange-50 text-orange-700 border-orange-200",
    icon: AlertCircle,
  },
};

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.Pending;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${config.style}`}>
      <Icon size={13} />
      {status}
    </span>
  );
}

function formatDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function OutpassHistory() {
  const [records] = useState(historyData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const counts = useMemo(() => ({
    total: records.length,
    pending: records.filter((r) => r.status === "Pending").length,
    approved: records.filter((r) => r.status === "Approved").length,
    completed: records.filter((r) => r.status === "Completed").length,
    rejected: records.filter((r) => r.status === "Rejected").length,
  }), [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.id.toLowerCase().includes(query) ||
        record.destination.toLowerCase().includes(query) ||
        record.reason.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const recordDate = new Date(`${record.departureDate}T00:00:00`);
      const now = new Date();
      const daysDifference = Math.floor(
        (new Date(now.getFullYear(), now.getMonth(), now.getDate()) -
          new Date(recordDate.getFullYear(), recordDate.getMonth(), recordDate.getDate())) /
          (1000 * 60 * 60 * 24)
      );

      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "Last 7 Days" && daysDifference >= 0 && daysDifference <= 7) ||
        (dateFilter === "Last 30 Days" && daysDifference >= 0 && daysDifference <= 30) ||
        (dateFilter === "Older" && daysDifference > 30);

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [records, search, statusFilter, dateFilter]);

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Destination",
      "Reason",
      "Departure Date",
      "Departure Time",
      "Return Date",
      "Return Time",
      "Status",
      "Parent Verification",
      "Admin Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.id,
      record.destination,
      record.reason,
      record.departureDate,
      record.departureTime,
      record.returnDate,
      record.returnTime,
      record.status,
      record.parentStatus,
      record.adminStatus,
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
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "student-outpass-history.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDateFilter("All");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Header */}
        <section>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/student/dashboard" className="hover:text-[#123C78]">
              Student Portal
            </Link>
            <span>/</span>
            <span className="font-medium text-[#123C78]">Outpass History</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Outpass History
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                View and track all your previous and current outpass applications.
              </p>
            </div>

            <button
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
            >
              <Download size={17} />
              Export History
            </button>
          </div>
        </section>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[
            {
              label: "Total Requests",
              value: counts.total,
              icon: History,
              color: "bg-blue-50 text-blue-700",
            },
            {
              label: "Pending",
              value: counts.pending,
              icon: Clock3,
              color: "bg-amber-50 text-amber-700",
            },
            {
              label: "Approved",
              value: counts.approved,
              icon: CheckCircle2,
              color: "bg-green-50 text-green-700",
            },
            {
              label: "Completed",
              value: counts.completed,
              icon: ShieldCheck,
              color: "bg-indigo-50 text-indigo-700",
            },
            {
              label: "Rejected",
              value: counts.rejected,
              icon: XCircle,
              color: "bg-red-50 text-red-700",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={20} />
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    {item.value.toString().padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-700">
                  {item.label}
                </p>
              </div>
            );
          })}
        </section>

        {/* Search and Filters */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Outpass ID, destination or reason..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative lg:col-span-3">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-3 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
                <option value="Rejected">Rejected</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Expired">Expired</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                <option value="All">All Dates</option>
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="Older">Older</option>
              </select>
            </div>
          </div>

          <div className="mt-3 flex justify-end">
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123C78] hover:underline"
            >
              <RotateCcw size={13} />
              Reset Filters
            </button>
          </div>
        </section>

        {/* History Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                All Outpass Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRecords.length} record(s) found
              </p>
            </div>
            <span className="text-xs text-slate-400">
              Latest records first
            </span>
          </div>

          {filteredRecords.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <History size={32} className="mx-auto text-slate-300" />
              <h3 className="mt-3 font-bold text-slate-800">
                No history records found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-y border-slate-100 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-4">Outpass Details</th>
                    <th className="px-4 py-4">Travel Date</th>
                    <th className="px-4 py-4">Destination</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-bold text-slate-800">
                          {record.id}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {record.reason}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          Submitted: {record.submittedAt}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                          <CalendarDays size={15} className="text-slate-400" />
                          {formatDate(record.departureDate)}
                        </div>
                        <p className="mt-1 pl-6 text-xs text-slate-400">
                          {record.departureTime}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                          <MapPin size={15} className="text-slate-400" />
                          {record.destination}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <StatusBadge status={record.status} />
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelectedRecord(record)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Outpass History Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedRecord.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {selectedRecord.destination}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.reason}
                  </p>
                </div>
                <StatusBadge status={selectedRecord.status} />
              </div>

              {/* Timeline */}
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-4 text-sm font-bold text-slate-800">
                  Request Timeline
                </h3>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#123C78]">
                      <FileText size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Request Submitted
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {selectedRecord.submittedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      selectedRecord.parentStatus === "Verified"
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      <ShieldCheck size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Parent Verification
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {selectedRecord.parentStatus}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      selectedRecord.adminStatus === "Approved"
                        ? "bg-green-50 text-green-700"
                        : selectedRecord.adminStatus === "Rejected"
                        ? "bg-red-50 text-red-700"
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      <UserCheck size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Hostel Admin Decision
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {selectedRecord.adminStatus}
                      </p>
                      {selectedRecord.approvedAt !== "-" && (
                        <p className="mt-1 text-xs text-slate-400">
                          {selectedRecord.approvedAt}
                        </p>
                      )}
                    </div>
                  </div>

                  {selectedRecord.status === "Completed" && (
                    <>
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                          <MapPin size={15} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            Gate Check-Out
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {selectedRecord.exitAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700">
                          <CheckCircle2 size={15} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            Gate Check-In
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {selectedRecord.entryAt}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Schedule */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-400">Departure</p>
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    {formatDate(selectedRecord.departureDate)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.departureTime}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-400">Expected Return</p>
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    {formatDate(selectedRecord.returnDate)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.returnTime}
                  </p>
                </div>
              </div>

              {selectedRecord.rejectionReason && (
                <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                  <p className="flex items-center gap-2 text-xs font-bold text-red-700">
                    <AlertCircle size={15} />
                    Rejection Reason
                  </p>
                  <p className="mt-2 text-sm text-red-600">
                    {selectedRecord.rejectionReason}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs font-bold text-slate-600">
                  Additional Notes
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedRecord.notes || "No additional notes."}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 p-5">
              <button
                onClick={() => setSelectedRecord(null)}
                className="w-full rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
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

export default OutpassHistory;
