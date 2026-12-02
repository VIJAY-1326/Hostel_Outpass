
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Clock3,
  Search,
  CalendarDays,
  MapPin,
  UserRound,
  Phone,
  X,
  Eye,
  RefreshCw,
  ShieldAlert,
  CheckCircle2,
  Timer,
  Filter,
  ArrowUpRight,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-1042",
    name: "Vijay Sai",
    roll: "23A91A6201",
    department: "CSD - Data Science",
    hostel: "Boys Hostel - Block A",
    room: "A-204",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    departure: "02 Dec 2026, 09:00 AM",
    expectedReturn: "02 Dec 2026, 05:00 PM",
    delay: 75,
    parentPhone: "******649",
    status: "Late",
    priority: "High",
    lastUpdate: "02 Dec 2026, 06:15 PM",
  },
  {
    id: "OP-2026-1038",
    name: "Rahul Kumar",
    roll: "23A91A6208",
    department: "CSE",
    hostel: "Boys Hostel - Block B",
    room: "B-112",
    destination: "Srikakulam",
    reason: "Medical Appointment",
    departure: "02 Dec 2026, 08:00 AM",
    expectedReturn: "02 Dec 2026, 04:00 PM",
    delay: 130,
    parentPhone: "******218",
    status: "Late",
    priority: "Critical",
    lastUpdate: "02 Dec 2026, 06:10 PM",
  },
  {
    id: "OP-2026-1031",
    name: "Arjun Varma",
    roll: "23A91A6215",
    department: "ECE",
    hostel: "Boys Hostel - Block A",
    room: "A-108",
    destination: "Tekkali",
    reason: "Family Function",
    departure: "02 Dec 2026, 10:00 AM",
    expectedReturn: "02 Dec 2026, 05:30 PM",
    delay: 35,
    parentPhone: "******735",
    status: "Late",
    priority: "Medium",
    lastUpdate: "02 Dec 2026, 06:05 PM",
  },
  {
    id: "OP-2026-1025",
    name: "Kiran Teja",
    roll: "23A91A6220",
    department: "IT",
    hostel: "Boys Hostel - Block C",
    room: "C-205",
    destination: "Palasa",
    reason: "Personal Work",
    departure: "01 Dec 2026, 09:00 AM",
    expectedReturn: "01 Dec 2026, 07:00 PM",
    delay: 0,
    parentPhone: "******410",
    status: "Returned",
    priority: "Resolved",
    lastUpdate: "01 Dec 2026, 08:10 PM",
  },
  {
    id: "OP-2026-1019",
    name: "Sai Charan",
    roll: "23A91A6233",
    department: "CSD - Data Science",
    hostel: "Boys Hostel - Block A",
    room: "A-210",
    destination: "Srikakulam",
    reason: "Personal Work",
    departure: "01 Dec 2026, 08:30 AM",
    expectedReturn: "01 Dec 2026, 06:00 PM",
    delay: 0,
    parentPhone: "******826",
    status: "Returned",
    priority: "Resolved",
    lastUpdate: "01 Dec 2026, 06:45 PM",
  },
];

function formatDelay(minutes) {
  if (!minutes) return "On time";
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  if (hours === 0) return `${remaining} min`;
  if (remaining === 0) return `${hours} hr`;
  return `${hours} hr ${remaining} min`;
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Late: "bg-red-50 text-red-700 border-red-100",
    Returned: "bg-green-50 text-green-700 border-green-100",
  };

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-amber-100 text-amber-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[priority] || "bg-slate-100 text-slate-600"}`}>
      {priority}
    </span>
  );
}

function LateReturns() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const lateRecords = records.filter((record) => record.status === "Late");
  const returnedRecords = records.filter((record) => record.status === "Returned");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.name.toLowerCase().includes(query) ||
        record.roll.toLowerCase().includes(query) ||
        record.id.toLowerCase().includes(query) ||
        record.destination.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || record.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [records, search, statusFilter, priorityFilter]);

  const markAsReturned = (id) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? {
              ...record,
              status: "Returned",
              priority: "Resolved",
              delay: record.delay,
              lastUpdate: new Date().toLocaleString("en-IN"),
            }
          : record
      )
    );

    setSelectedRecord(null);
  };

  const getPriority = (priority) => {
    if (priority === "Critical") return "Immediate attention required";
    if (priority === "High") return "Follow up with student";
    if (priority === "Medium") return "Monitor return status";
    return "Return completed";
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Link to="/student/dashboard" className="hover:text-[#123C78]">
                Student Portal
              </Link>
              <span>/</span>
              <span className="font-medium text-[#123C78]">Late Returns</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Late Return Monitoring
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Review outpass return timings and late-return records.
            </p>
          </div>

          <Link
            to="/student/outpass-history"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            View Outpass History
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Alert */}
        {lateRecords.length > 0 && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <ShieldAlert size={21} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-red-800">
                Late Return Alert
              </h3>
              <p className="mt-1 text-xs leading-5 text-red-700">
                There are {lateRecords.length} demo records marked as late. If you are currently outside the campus, contact your Hostel Admin or the designated hostel authority immediately.
              </p>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Records"
            value={records.length}
            subtitle="All displayed records"
            icon={CalendarDays}
            color="bg-blue-50 text-blue-700"
          />
          <StatCard
            title="Late Returns"
            value={lateRecords.length}
            subtitle="Currently marked late"
            icon={AlertTriangle}
            color="bg-red-50 text-red-600"
          />
          <StatCard
            title="Critical Alerts"
            value={lateRecords.filter((item) => item.priority === "Critical").length}
            subtitle="Require immediate attention"
            icon={ShieldAlert}
            color="bg-orange-50 text-orange-600"
          />
          <StatCard
            title="Returned"
            value={returnedRecords.length}
            subtitle="Marked as returned"
            icon={CheckCircle2}
            color="bg-green-50 text-green-600"
          />
        </div>

        {/* Records */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Return Status Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Search and review your outpass return status.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, roll no, ID..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#123C78] sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                <option value="All">All Status</option>
                <option value="Late">Late</option>
                <option value="Returned">Returned</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                <option value="All">All Priority</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student / Outpass</th>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Expected Return</th>
                  <th className="px-5 py-4">Delay</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="transition hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-slate-800">{record.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{record.roll}</p>
                      <p className="mt-1 text-[11px] font-medium text-[#123C78]">{record.id}</p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">{record.destination}</p>
                      <p className="mt-1 text-xs text-slate-400">{record.reason}</p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{record.expectedReturn}</p>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`text-sm font-bold ${record.delay > 0 ? "text-red-600" : "text-green-600"}`}>
                        {formatDelay(record.delay)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <PriorityBadge priority={record.priority} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={record.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#123C78] transition hover:bg-blue-50"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <Filter size={28} className="mx-auto text-slate-300" />
                      <p className="mt-3 text-sm font-semibold text-slate-600">
                        No matching records found
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row">
            <span>Showing {filteredRecords.length} of {records.length} records</span>
            <span>Sample frontend data</span>
          </div>
        </section>

        {/* Helpful Note */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <Clock3 size={20} className="mt-0.5 shrink-0 text-[#123C78]" />
            <div>
              <h3 className="text-sm font-bold text-[#123C78]">Return Time Guidelines</h3>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-blue-800">
                <li>Return to the hostel before your approved return time.</li>
                <li>If you expect a delay, inform your parent and Hostel Admin.</li>
                <li>Follow the official hostel late-return procedure.</li>
                <li>Complete your gate check-in when you return to campus.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Details Modal */}
        {selectedRecord && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setSelectedRecord(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Return Details</h2>
                  <p className="mt-1 text-xs text-slate-500">{selectedRecord.id}</p>
                </div>
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-5 p-5">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-[#123C78]">
                    <UserRound size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-800">{selectedRecord.name}</h3>
                    <p className="mt-1 text-xs text-slate-500">{selectedRecord.roll}</p>
                    <p className="mt-1 text-xs text-slate-500">{selectedRecord.department}</p>
                  </div>
                  <StatusBadge status={selectedRecord.status} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-400">Hostel</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">{selectedRecord.hostel}</p>
                    <p className="text-xs text-slate-500">Room {selectedRecord.room}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Destination</p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-slate-700">
                      <MapPin size={14} /> {selectedRecord.destination}
                    </p>
                    <p className="text-xs text-slate-500">{selectedRecord.reason}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Departure</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">{selectedRecord.departure}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Expected Return</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">{selectedRecord.expectedReturn}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-600">Return Delay</span>
                    <span className={`text-lg font-bold ${selectedRecord.delay > 0 ? "text-red-600" : "text-green-600"}`}>
                      {formatDelay(selectedRecord.delay)}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-500">Priority</span>
                    <PriorityBadge priority={selectedRecord.priority} />
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    {getPriority(selectedRecord.priority)}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Phone size={15} />
                  Parent contact: {selectedRecord.parentPhone}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <RefreshCw size={14} />
                  Last updated: {selectedRecord.lastUpdate}
                </div>

                {selectedRecord.status === "Late" && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                    This record is currently marked as late in the sample data. The actual return status must be confirmed by the Main Gate Security check-in transaction.
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                  <button
                    onClick={() => setSelectedRecord(null)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Close
                  </button>
                  {selectedRecord.status === "Late" && (
                    <button
                      onClick={() => markAsReturned(selectedRecord.id)}
                      className="rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
                    >
                      Mark as Returned (Demo)
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LateReturns;
