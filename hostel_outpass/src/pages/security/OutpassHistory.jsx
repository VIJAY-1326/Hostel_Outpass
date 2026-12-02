
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  History,
  ShieldCheck,
  User,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  LogOut,
  LogIn,
  FileText,
  QrCode,
  AlertCircle,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-1042",
    name: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    appliedDate: "2026-12-01",
    departureDate: "2026-12-02",
    departureTime: "09:42 AM",
    expectedReturn: "06:00 PM",
    actualReturn: "05:35 PM",
    status: "Completed",
    parentVerification: "Verified",
    adminApproval: "Approved",
  },
  {
    id: "OP-2026-1045",
    name: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    destination: "Srikakulam",
    reason: "Family Function",
    appliedDate: "2026-12-01",
    departureDate: "2026-12-02",
    departureTime: "10:15 AM",
    expectedReturn: "06:00 PM",
    actualReturn: "",
    status: "Active",
    parentVerification: "Verified",
    adminApproval: "Approved",
  },
  {
    id: "OP-2026-1047",
    name: "Arjun Reddy",
    roll: "23A91A0507",
    hostel: "Boys Hostel - B",
    destination: "Tekkali",
    reason: "Personal Work",
    appliedDate: "2026-12-01",
    departureDate: "2026-12-02",
    departureTime: "10:30 AM",
    expectedReturn: "04:00 PM",
    actualReturn: "",
    status: "Active",
    parentVerification: "Verified",
    adminApproval: "Approved",
  },
  {
    id: "OP-2026-1038",
    name: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    destination: "Palasa",
    reason: "Medical Appointment",
    appliedDate: "2026-11-30",
    departureDate: "2026-12-01",
    departureTime: "08:20 AM",
    expectedReturn: "03:00 PM",
    actualReturn: "01:15 PM",
    status: "Completed",
    parentVerification: "Verified",
    adminApproval: "Approved",
  },
  {
    id: "OP-2026-1035",
    name: "Manoj Kumar",
    roll: "23A91A0512",
    hostel: "Boys Hostel - C",
    destination: "Palasa",
    reason: "Personal Work",
    appliedDate: "2026-11-29",
    departureDate: "2026-11-30",
    departureTime: "04:45 PM",
    expectedReturn: "08:00 PM",
    actualReturn: "",
    status: "Rejected",
    parentVerification: "Verified",
    adminApproval: "Rejected",
  },
  {
    id: "OP-2026-1032",
    name: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    destination: "Srikakulam",
    reason: "Family Function",
    appliedDate: "2026-11-28",
    departureDate: "2026-11-29",
    departureTime: "03:30 PM",
    expectedReturn: "07:00 PM",
    actualReturn: "06:45 PM",
    status: "Completed",
    parentVerification: "Verified",
    adminApproval: "Approved",
  },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700",
  Active: "bg-blue-50 text-blue-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function OutpassHistory() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const completedCount = records.filter(
    (record) => record.status === "Completed"
  ).length;

  const activeCount = records.filter(
    (record) => record.status === "Active"
  ).length;

  const rejectedCount = records.filter(
    (record) => record.status === "Rejected"
  ).length;

  const filteredRecords = useMemo(() => {
    return records
      .filter((record) => {
        const value = search.trim().toLowerCase();

        const matchesSearch =
          !value ||
          record.name.toLowerCase().includes(value) ||
          record.roll.toLowerCase().includes(value) ||
          record.id.toLowerCase().includes(value) ||
          record.destination.toLowerCase().includes(value);

        const matchesStatus =
          statusFilter === "All" || record.status === statusFilter;

        const matchesHostel =
          hostelFilter === "All" || record.hostel === hostelFilter;

        const matchesFrom =
          !fromDate || record.departureDate >= fromDate;

        const matchesTo =
          !toDate || record.departureDate <= toDate;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesHostel &&
          matchesFrom &&
          matchesTo
        );
      })
      .sort((a, b) =>
        `${b.departureDate} ${b.departureTime}`.localeCompare(
          `${a.departureDate} ${a.departureTime}`
        )
      );
  }, [
    records,
    search,
    statusFilter,
    hostelFilter,
    fromDate,
    toDate,
  ]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setFromDate("");
    setToDate("");
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Destination",
      "Reason",
      "Applied Date",
      "Departure Date",
      "Departure Time",
      "Expected Return",
      "Actual Return",
      "Status",
      "Parent Verification",
      "Admin Approval",
    ];

    const rows = filteredRecords.map((record) => [
      record.id,
      record.name,
      record.roll,
      record.hostel,
      record.destination,
      record.reason,
      record.appliedDate,
      record.departureDate,
      record.departureTime,
      record.expectedReturn,
      record.actualReturn || "Not Returned",
      record.status,
      record.parentVerification,
      record.adminApproval,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "security-outpass-history.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
              <ShieldCheck size={17} />
              Gate Security
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Outpass History
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Review historical outpass records and student gate movements.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D3062]"
          >
            <Download size={17} />
            Export History
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Outpasses"
            value={records.length}
            subtitle="All historical records"
            icon={History}
            color="blue"
          />

          <StatCard
            title="Completed"
            value={completedCount}
            subtitle="Returned and completed"
            icon={CheckCircle2}
            color="emerald"
          />

          <StatCard
            title="Active Outpasses"
            value={activeCount}
            subtitle="Students currently outside"
            icon={Clock}
            color="amber"
          />

          <StatCard
            title="Rejected"
            value={rejectedCount}
            subtitle="Not authorized for movement"
            icon={XCircle}
            color="red"
          />
        </div>

        {/* Information Banner */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <History size={20} className="mt-0.5 shrink-0 text-blue-700" />
          <div>
            <h3 className="text-sm font-bold text-blue-900">
              Historical Outpass Monitoring
            </h3>
            <p className="mt-1 text-xs leading-5 text-blue-800">
              Review approved outpasses, completed student returns and rejected
              requests. Security Staff can view these records but cannot change
              Hostel Admin approval decisions.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">
              Search & Filter History
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <div className="xl:col-span-2">
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Search Student / Outpass ID
              </label>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, roll number, ID..."
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Outpass Status
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="Active">Active</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Hostel
              </label>

              <select
                value={hostelFilter}
                onChange={(e) => setHostelFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Hostels</option>
                <option value="Boys Hostel - A">Boys Hostel - A</option>
                <option value="Boys Hostel - B">Boys Hostel - B</option>
                <option value="Boys Hostel - C">Boys Hostel - C</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                From Date
              </label>

              <input
                type="date"
                value={fromDate}
                max={toDate || undefined}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                To Date
              </label>

              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-end xl:col-span-2">
              <button
                onClick={resetFilters}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Outpass Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Historical student outpass and gate movement details
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredRecords.length} Records Found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Student Details</th>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Destination</th>
                  <th className="px-5 py-4 font-semibold">Departure</th>
                  <th className="px-5 py-4 font-semibold">Return</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                          {record.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {record.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {record.roll}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {record.hostel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-blue-700">
                      {record.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="flex items-center gap-1.5 text-sm text-slate-700">
                        <MapPin size={14} className="text-slate-400" />
                        {record.destination}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.reason}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {formatDate(record.departureDate)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.departureTime}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {record.actualReturn ? (
                        <>
                          <p className="text-sm font-semibold text-emerald-700">
                            {record.actualReturn}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Returned
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-sm text-slate-600">
                            {record.expectedReturn}
                          </p>
                          <p className="mt-1 text-xs text-amber-600">
                            Awaiting return
                          </p>
                        </>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[record.status]}`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        title="View outpass details"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 && (
              <div className="px-5 py-14 text-center">
                <History size={30} className="mx-auto text-slate-300" />
                <h3 className="mt-3 font-semibold text-slate-800">
                  No Outpass Records Found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or filter options.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredRecords.length} of {records.length} demo records
            </p>
          </div>
        </div>

        {/* Outpass Details Modal */}
        {selectedRecord && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setSelectedRecord(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <FileText size={15} />
                    OUTPASS DETAILS
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">
                    {selectedRecord.id}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedRecord(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <XCircle size={21} />
                </button>
              </div>

              <div className="space-y-6 p-5">

                {/* Student */}
                <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-700">
                    <User size={23} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">
                      {selectedRecord.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedRecord.roll}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <h3 className="mb-4 text-sm font-bold text-slate-900">
                    Outpass Information
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InfoItem label="Hostel" value={selectedRecord.hostel} />
                    <InfoItem label="Destination" value={selectedRecord.destination} />
                    <InfoItem label="Reason" value={selectedRecord.reason} />
                    <InfoItem label="Applied Date" value={formatDate(selectedRecord.appliedDate)} />
                    <InfoItem label="Departure Date" value={formatDate(selectedRecord.departureDate)} />
                    <InfoItem label="Departure Time" value={selectedRecord.departureTime} />
                    <InfoItem label="Expected Return" value={selectedRecord.expectedReturn} />
                    <InfoItem label="Actual Return" value={selectedRecord.actualReturn || "Not recorded"} />
                  </div>
                </div>

                {/* Verification */}
                <div>
                  <h3 className="mb-4 text-sm font-bold text-slate-900">
                    Approval & Verification
                  </h3>

                  <div className="space-y-3">
                    <VerificationRow
                      label="Parent OTP Verification"
                      value={selectedRecord.parentVerification}
                    />
                    <VerificationRow
                      label="Hostel Admin Approval"
                      value={selectedRecord.adminApproval}
                    />
                    <VerificationRow
                      label="Outpass Status"
                      value={selectedRecord.status}
                    />
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h3 className="mb-4 text-sm font-bold text-slate-900">
                    Gate Movement Timeline
                  </h3>

                  <div className="space-y-4">
                    <TimelineItem
                      icon={FileText}
                      title="Outpass Created"
                      description={`Applied on ${formatDate(selectedRecord.appliedDate)}`}
                      color="blue"
                    />

                    <TimelineItem
                      icon={CheckCircle2}
                      title="Outpass Approved"
                      description="Approved by Hostel Admin"
                      color="emerald"
                    />

                    <TimelineItem
                      icon={LogOut}
                      title="Student Checked Out"
                      description={`${formatDate(selectedRecord.departureDate)} · ${selectedRecord.departureTime}`}
                      color="blue"
                    />

                    {selectedRecord.actualReturn ? (
                      <TimelineItem
                        icon={LogIn}
                        title="Student Checked In"
                        description={`${formatDate(selectedRecord.departureDate)} · ${selectedRecord.actualReturn}`}
                        color="emerald"
                      />
                    ) : (
                      <TimelineItem
                        icon={Clock}
                        title="Awaiting Return"
                        description={`Expected return: ${selectedRecord.expectedReturn}`}
                        color="amber"
                      />
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-3">
                  <p className="text-xs leading-5 text-blue-800">
                    This is a read-only history view. Security Staff cannot
                    modify approval decisions or historical outpass information.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 p-5">
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white hover:bg-[#0D3062]"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Outpass history is a read-only monitoring feature. Historical
            approval information and gate transactions should be preserved
            without unauthorized modifications. This page currently uses
            frontend sample data.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${styles[color]}`}>
          <Icon size={22} />
        </div>
        <History size={17} className="text-slate-300" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="mt-2 text-xs text-slate-400">
        {subtitle}
      </p>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-2 break-words text-sm font-semibold text-slate-800">
        {value}
      </p>
    </div>
  );
}

function VerificationRow({ label, value }) {
  const isApproved = ["Verified", "Approved", "Completed"].includes(value);

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
      <span className="text-xs text-slate-600">{label}</span>
      <span
        className={`flex items-center gap-1.5 text-xs font-semibold ${
          isApproved ? "text-emerald-700" : "text-red-600"
        }`}
      >
        {isApproved ? (
          <CheckCircle2 size={14} />
        ) : (
          <AlertCircle size={14} />
        )}
        {value}
      </span>
    </div>
  );
}

function TimelineItem({ icon: Icon, title, description, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="flex items-start gap-3">
      <div className={`rounded-xl p-2.5 ${styles[color]}`}>
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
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
