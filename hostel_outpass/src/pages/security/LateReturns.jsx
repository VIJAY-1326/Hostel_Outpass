
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  AlertTriangle,
  Clock,
  User,
  MapPin,
  CalendarDays,
  Phone,
  Eye,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ShieldCheck,
  Timer,
  AlertCircle,
  LogIn,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-1045",
    name: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    destination: "Srikakulam",
    phone: "9876543210",
    departureDate: "2026-12-02",
    departureTime: "10:15 AM",
    expectedReturn: "02:00 PM",
    delay: 180,
    priority: "Critical",
    status: "Not Returned",
    parent: "Ramesh Kumar",
    parentPhone: "9876501234",
  },
  {
    id: "OP-2026-1047",
    name: "Arjun Reddy",
    roll: "23A91A0507",
    hostel: "Boys Hostel - B",
    destination: "Tekkali",
    phone: "9876543211",
    departureDate: "2026-12-02",
    departureTime: "10:30 AM",
    expectedReturn: "04:00 PM",
    delay: 60,
    priority: "High",
    status: "Not Returned",
    parent: "Srinivas Reddy",
    parentPhone: "9876501235",
  },
  {
    id: "OP-2026-1032",
    name: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    destination: "Srikakulam",
    phone: "9876543212",
    departureDate: "2026-12-01",
    departureTime: "03:30 PM",
    expectedReturn: "07:00 PM",
    delay: 120,
    priority: "Critical",
    status: "Not Returned",
    parent: "Krishna Rao",
    parentPhone: "9876501236",
  },
  {
    id: "OP-2026-1050",
    name: "Manoj Kumar",
    roll: "23A91A0512",
    hostel: "Boys Hostel - C",
    destination: "Palasa",
    phone: "9876543213",
    departureDate: "2026-12-02",
    departureTime: "11:00 AM",
    expectedReturn: "05:00 PM",
    delay: 30,
    priority: "Moderate",
    status: "Not Returned",
    parent: "Ravi Kumar",
    parentPhone: "9876501237",
  },
];

const priorityStyles = {
  Critical: "bg-red-50 text-red-700 border-red-100",
  High: "bg-orange-50 text-orange-700 border-orange-100",
  Moderate: "bg-amber-50 text-amber-700 border-amber-100",
};

export default function LateReturns() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [confirmRecord, setConfirmRecord] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const activeRecords = records.filter(
    (record) => record.status === "Not Returned"
  );

  const criticalCount = activeRecords.filter(
    (record) => record.priority === "Critical"
  ).length;

  const highCount = activeRecords.filter(
    (record) => record.priority === "High"
  ).length;

  const moderateCount = activeRecords.filter(
    (record) => record.priority === "Moderate"
  ).length;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const value = search.toLowerCase();

      const matchesSearch =
        record.name.toLowerCase().includes(value) ||
        record.roll.toLowerCase().includes(value) ||
        record.id.toLowerCase().includes(value) ||
        record.destination.toLowerCase().includes(value);

      const matchesPriority =
        priorityFilter === "All" ||
        record.priority === priorityFilter;

      const matchesHostel =
        hostelFilter === "All" ||
        record.hostel === hostelFilter;

      return (
        matchesSearch &&
        matchesPriority &&
        matchesHostel
      );
    });
  }, [records, search, priorityFilter, hostelFilter]);

  const markAsReturned = (id) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? {
              ...record,
              status: "Returned",
              actualReturn: new Date().toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              }),
            }
          : record
      )
    );

    setConfirmRecord(null);
    setSelectedRecord(null);
    setSuccessMessage(`Return status updated for ${id}.`);

    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const resetFilters = () => {
    setSearch("");
    setPriorityFilter("All");
    setHostelFilter("All");
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Destination",
      "Departure Date",
      "Departure Time",
      "Expected Return",
      "Delay Minutes",
      "Priority",
      "Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.id,
      record.name,
      record.roll,
      record.hostel,
      record.destination,
      record.departureDate,
      record.departureTime,
      record.expectedReturn,
      record.delay,
      record.priority,
      record.status,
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
    link.download = "security-late-returns.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatDelay = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${remainingMinutes} min`;
    if (remainingMinutes === 0) return `${hours} hr`;
    return `${hours} hr ${remainingMinutes} min`;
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
              Late Returns
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor students who have not returned before their expected time.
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

        {/* Alert Banner */}
        <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-3 text-red-600">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h2 className="font-bold text-red-900">
                Late Return Monitoring Alert
              </h2>
              <p className="mt-1 text-xs leading-5 text-red-700">
                These sample records show students whose expected return time
                has passed. Verify their current status before taking action.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-700">
            {activeRecords.length} Active Alerts
          </span>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Late Returns"
            value={activeRecords.length}
            subtitle="Currently not returned"
            icon={AlertTriangle}
            color="red"
          />

          <StatCard
            title="Critical Priority"
            value={criticalCount}
            subtitle="Requires urgent attention"
            icon={AlertCircle}
            color="red"
          />

          <StatCard
            title="High Priority"
            value={highCount}
            subtitle="Follow-up required"
            icon={Clock}
            color="orange"
          />

          <StatCard
            title="Moderate Priority"
            value={moderateCount}
            subtitle="Monitor return status"
            icon={Timer}
            color="amber"
          />
        </div>

        {/* Priority Legend */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">
            Priority Classification
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <PriorityInfo
              title="Critical"
              description="Delay greater than 2 hours"
              color="red"
            />
            <PriorityInfo
              title="High"
              description="Delay between 1 and 2 hours"
              color="orange"
            />
            <PriorityInfo
              title="Moderate"
              description="Delay up to 1 hour"
              color="amber"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">
              Filter Late Returns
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
                Priority
              </label>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Moderate">Moderate</option>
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

        {/* Records Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Late Return Student Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Outpass records requiring return-status verification
              </p>
            </div>

            <span className="w-fit rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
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
                  <th className="px-5 py-4 font-semibold">Expected Return</th>
                  <th className="px-5 py-4 font-semibold">Delay</th>
                  <th className="px-5 py-4 font-semibold">Priority</th>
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
                      <p className="flex items-center gap-1.5 text-sm text-slate-700">
                        <MapPin size={14} className="text-slate-400" />
                        {record.destination}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Departed: {record.departureTime}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {record.expectedReturn}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.departureDate}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1.5 text-sm font-bold text-red-600">
                        <Clock size={14} />
                        {formatDelay(record.delay)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${priorityStyles[record.priority]}`}
                      >
                        {record.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedRecord(record)}
                          title="View details"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <Eye size={16} />
                        </button>

                        {record.status === "Not Returned" && (
                          <button
                            onClick={() => setConfirmRecord(record)}
                            title="Mark as returned"
                            className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                          >
                            <LogIn size={16} />
                          </button>
                        )}

                        {record.status === "Returned" && (
                          <span className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
                            <CheckCircle2 size={16} />
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 && (
              <div className="px-5 py-14 text-center">
                <CheckCircle2 size={30} className="mx-auto text-emerald-400" />
                <h3 className="mt-3 font-semibold text-slate-800">
                  No Matching Records
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing the filters or search keywords.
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

        {/* Student Details Modal */}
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
                    Late Return Details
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

                <DetailRow label="Outpass ID" value={selectedRecord.id} />
                <DetailRow label="Hostel" value={selectedRecord.hostel} />
                <DetailRow label="Destination" value={selectedRecord.destination} />
                <DetailRow label="Departure Date" value={selectedRecord.departureDate} />
                <DetailRow label="Departure Time" value={selectedRecord.departureTime} />
                <DetailRow label="Expected Return" value={selectedRecord.expectedReturn} />
                <DetailRow label="Delay Duration" value={formatDelay(selectedRecord.delay)} />
                <DetailRow label="Student Contact" value={selectedRecord.phone} />
                <DetailRow label="Parent Name" value={selectedRecord.parent} />
                <DetailRow label="Parent Contact" value={selectedRecord.parentPhone} />

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">Priority</span>
                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${priorityStyles[selectedRecord.priority]}`}
                  >
                    {selectedRecord.priority}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Current Status</span>
                  <span className="text-sm font-semibold text-red-600">
                    {selectedRecord.status}
                  </span>
                </div>

                <div className="rounded-xl border border-amber-100 bg-amber-50 p-3">
                  <p className="text-xs leading-5 text-amber-800">
                    Contact information is demonstration data. In production,
                    contact details should be shown only to authorized staff.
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

        {/* Confirmation Modal */}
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
                Confirm Return Status
              </h2>

              <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                Confirm that the student has returned to the hostel.
                This will close the demo late-return alert.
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
                  onClick={() => markAsReturned(confirmRecord.id)}
                  className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Confirm Returned
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Late-return alerts should be generated from the approved outpass
            expected return time and actual gate check-in time. The priority
            and delay values in this page are sample data. Confirm the student's
            physical return before updating the return status.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const styles = {
    red: "bg-red-50 text-red-700",
    orange: "bg-orange-50 text-orange-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${styles[color]}`}>
          <Icon size={22} />
        </div>
        <AlertTriangle size={17} className="text-slate-300" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>
      <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

function PriorityInfo({ title, description, color }) {
  const styles = {
    red: "bg-red-50 border-red-200 text-red-700",
    orange: "bg-orange-50 border-orange-200 text-orange-700",
    amber: "bg-amber-50 border-amber-200 text-amber-700",
  };

  return (
    <div className={`rounded-xl border p-4 ${styles[color]}`}>
      <p className="text-sm font-bold">{title}</p>
      <p className="mt-1 text-xs opacity-80">{description}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="max-w-[60%] break-words text-right text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}
