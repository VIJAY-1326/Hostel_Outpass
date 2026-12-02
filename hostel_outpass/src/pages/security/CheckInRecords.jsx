
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  LogIn,
  CalendarDays,
  Clock,
  User,
  MapPin,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  ArrowDownToLine,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-1042",
    name: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    destination: "Visakhapatnam",
    date: "2026-12-02",
    checkoutTime: "09:42 AM",
    checkinTime: "05:35 PM",
    expectedReturn: "06:00 PM",
    status: "Returned",
    security: "Gate Staff 01",
  },
  {
    id: "OP-2026-1045",
    name: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    destination: "Srikakulam",
    date: "2026-12-02",
    checkoutTime: "10:15 AM",
    checkinTime: "",
    expectedReturn: "06:00 PM",
    status: "Outside",
    security: "Gate Staff 01",
  },
  {
    id: "OP-2026-1047",
    name: "Arjun Reddy",
    roll: "23A91A0507",
    hostel: "Boys Hostel - B",
    destination: "Tekkali",
    date: "2026-12-02",
    checkoutTime: "10:30 AM",
    checkinTime: "",
    expectedReturn: "04:00 PM",
    status: "Outside",
    security: "Gate Staff 02",
  },
  {
    id: "OP-2026-1038",
    name: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    destination: "Palasa",
    date: "2026-12-02",
    checkoutTime: "08:20 AM",
    checkinTime: "01:15 PM",
    expectedReturn: "03:00 PM",
    status: "Returned",
    security: "Gate Staff 01",
  },
  {
    id: "OP-2026-1032",
    name: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    destination: "Srikakulam",
    date: "2026-12-01",
    checkoutTime: "03:30 PM",
    checkinTime: "",
    expectedReturn: "07:00 PM",
    status: "Outside",
    security: "Gate Staff 01",
  },
];

const statusStyles = {
  Returned: "bg-emerald-50 text-emerald-700",
  Outside: "bg-blue-50 text-blue-700",
};

export default function CheckInRecords() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [confirmRecord, setConfirmRecord] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const today = "2026-12-02";

  const todayCheckIns = records.filter(
    (record) => record.date === today && record.status === "Returned"
  ).length;

  const outsideCount = records.filter(
    (record) => record.status === "Outside"
  ).length;

  const returnedCount = records.filter(
    (record) => record.status === "Returned"
  ).length;

  const filteredRecords = useMemo(() => {
    return records
      .filter((record) => {
        const value = search.toLowerCase();

        const matchesSearch =
          record.name.toLowerCase().includes(value) ||
          record.roll.toLowerCase().includes(value) ||
          record.id.toLowerCase().includes(value) ||
          record.destination.toLowerCase().includes(value);

        const matchesStatus =
          statusFilter === "All" || record.status === statusFilter;

        const matchesDate =
          !dateFilter || record.date === dateFilter;

        const matchesHostel =
          hostelFilter === "All" || record.hostel === hostelFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesDate &&
          matchesHostel
        );
      })
      .sort((a, b) =>
        `${b.date} ${b.checkoutTime}`.localeCompare(
          `${a.date} ${a.checkoutTime}`
        )
      );
  }, [records, search, statusFilter, dateFilter, hostelFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDateFilter("");
    setHostelFilter("All");
  };

  const recordCheckIn = (id) => {
    const currentTime = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? {
              ...record,
              checkinTime: currentTime,
              status: "Returned",
              checkinDate: today,
              checkinSecurity: "Current Gate Staff",
            }
          : record
      )
    );

    setConfirmRecord(null);
    setSuccessMessage(`Check-in recorded successfully for ${id}.`);

    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Destination",
      "Checkout Date",
      "Checkout Time",
      "Checkin Time",
      "Expected Return",
      "Status",
      "Security Staff",
    ];

    const rows = filteredRecords.map((record) => [
      record.id,
      record.name,
      record.roll,
      record.hostel,
      record.destination,
      record.date,
      record.checkoutTime,
      record.checkinTime || "Not Returned",
      record.expectedReturn,
      record.status,
      record.security,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "security-checkin-records.csv";
    link.click();
    URL.revokeObjectURL(url);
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
              Check-In Records
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor students returning to the hostel through the main gate.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D3062]"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={19} />
            {successMessage}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Today's Check-Ins"
            value={todayCheckIns}
            subtitle="Students returned today"
            icon={LogIn}
            iconStyle="bg-emerald-50 text-emerald-700"
          />

          <StatCard
            title="Currently Outside"
            value={outsideCount}
            subtitle="Awaiting hostel return"
            icon={MapPin}
            iconStyle="bg-amber-50 text-amber-700"
          />

          <StatCard
            title="Total Returned"
            value={returnedCount}
            subtitle="Completed return records"
            icon={CheckCircle2}
            iconStyle="bg-blue-50 text-blue-700"
          />
        </div>

        {/* Outside Students Alert */}
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-amber-600">
              <AlertCircle size={22} />
            </div>
            <div>
              <h3 className="font-bold text-amber-900">
                Students Awaiting Check-In
              </h3>
              <p className="mt-1 text-xs text-amber-800">
                Students who have exited but do not have a return entry.
              </p>
            </div>
          </div>

          <span className="text-2xl font-bold text-amber-800">
            {outsideCount}
          </span>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">Filter Check-In Records</h2>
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
                Return Status
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Returned">Returned</option>
                <option value="Outside">Currently Outside</option>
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
                Check-Out Date
              </label>

              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-end">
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

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Student Check-In History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Student entry and return transaction details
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
                  <th className="px-5 py-4 font-semibold">Check-Out</th>
                  <th className="px-5 py-4 font-semibold">Check-In</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="transition hover:bg-slate-50">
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
                      <p className="text-sm text-slate-700">
                        {record.checkoutTime}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.date}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {record.checkinTime ? (
                        <>
                          <p className="text-sm font-semibold text-emerald-700">
                            {record.checkinTime}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {record.checkinDate || record.date}
                          </p>
                        </>
                      ) : (
                        <span className="text-xs font-medium text-amber-600">
                          Not returned yet
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[record.status]}`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {record.status === "Outside" && (
                          <button
                            onClick={() => setConfirmRecord(record)}
                            className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                          >
                            <ArrowDownToLine size={15} />
                            Check-In
                          </button>
                        )}

                        <button
                          onClick={() => setSelectedRecord(record)}
                          title="View details"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 && (
              <div className="px-5 py-14 text-center">
                <Search size={30} className="mx-auto text-slate-300" />
                <h3 className="mt-3 font-semibold text-slate-800">
                  No records found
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

        {/* Check-In Confirmation Modal */}
        {confirmRecord && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setConfirmRecord(null)}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <LogIn size={27} />
              </div>

              <h2 className="mt-4 text-center text-lg font-bold text-slate-900">
                Confirm Student Check-In
              </h2>

              <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                Are you sure you want to record the return entry for this student?
              </p>

              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  {confirmRecord.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {confirmRecord.roll}
                </p>
                <p className="mt-2 text-xs font-semibold text-blue-700">
                  {confirmRecord.id}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setConfirmRecord(null)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={() => recordCheckIn(confirmRecord.id)}
                  className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Confirm Check-In
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Details Modal */}
        {selectedRecord && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setSelectedRecord(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Check-In Details
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.id}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedRecord(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <XCircle size={21} />
                </button>
              </div>

              <div className="space-y-4 p-5">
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

                <DetailRow label="Hostel" value={selectedRecord.hostel} />
                <DetailRow label="Destination" value={selectedRecord.destination} />
                <DetailRow label="Check-Out Date" value={selectedRecord.date} />
                <DetailRow label="Check-Out Time" value={selectedRecord.checkoutTime} />
                <DetailRow
                  label="Expected Return"
                  value={selectedRecord.expectedReturn}
                />
                <DetailRow
                  label="Actual Check-In"
                  value={selectedRecord.checkinTime || "Not recorded"}
                />
                <DetailRow
                  label="Security Staff"
                  value={selectedRecord.checkinSecurity || selectedRecord.security}
                />

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">
                    Current Status
                  </span>
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedRecord.status]}`}
                  >
                    {selectedRecord.status}
                  </span>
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

        {/* Note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Check-In should be recorded only after verifying the returning
            student's approved outpass and identity. This page currently
            updates local demo state; permanent transaction storage and
            validation will be implemented with the backend.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, iconStyle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${iconStyle}`}>
          <Icon size={22} />
        </div>
        <CalendarDays size={17} className="text-slate-300" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>
      <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}
