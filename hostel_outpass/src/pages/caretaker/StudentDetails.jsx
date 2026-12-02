
import { useMemo, useState } from "react";
import {
  Users,
  Search,
  Download,
  UserRound,
  Building2,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Eye,
  X,
  BedDouble,
  CheckCircle2,
  Clock,
  DoorOpen,
  ShieldCheck,
  GraduationCap,
  Filter,
  RotateCcw,
  ClipboardList,
  AlertTriangle,
} from "lucide-react";

const initialStudents = [
  {
    id: "STU-001",
    name: "Rahul Kumar",
    rollNo: "23CSD012",
    department: "CSD",
    year: "2nd Year",
    gender: "Male",
    hostel: "Boys Hostel - Block A",
    room: "A-102",
    bed: "Bed 1",
    phone: "9876543210",
    email: "rahul.kumar@example.com",
    parentName: "Ramesh Kumar",
    parentPhone: "9876501234",
    parentEmail: "ramesh@example.com",
    address: "Srikakulam, Andhra Pradesh",
    joinedDate: "2024-08-12",
    status: "Inside Hostel",
    outpassCount: 8,
    pendingRequests: 1,
    lastMovement: "2026-12-02T08:45:00",
    lastMovementType: "Checked In",
    emergencyContact: "9876501234",
  },
  {
    id: "STU-002",
    name: "Arjun Reddy",
    rollNo: "22CSD025",
    department: "CSD",
    year: "3rd Year",
    gender: "Male",
    hostel: "Boys Hostel - Block A",
    room: "B-201",
    bed: "Bed 2",
    phone: "9876543212",
    email: "arjun.reddy@example.com",
    parentName: "Venkata Reddy",
    parentPhone: "9876501236",
    parentEmail: "venkata@example.com",
    address: "Palasa, Andhra Pradesh",
    joinedDate: "2023-08-10",
    status: "Outside Hostel",
    outpassCount: 12,
    pendingRequests: 0,
    lastMovement: "2026-12-02T09:10:00",
    lastMovementType: "Checked Out",
    emergencyContact: "9876501236",
  },
  {
    id: "STU-003",
    name: "Sandeep Kumar",
    rollNo: "23CSD032",
    department: "CSD",
    year: "2nd Year",
    gender: "Male",
    hostel: "Boys Hostel - Block A",
    room: "B-108",
    bed: "Bed 1",
    phone: "9876543213",
    email: "sandeep.kumar@example.com",
    parentName: "Mohan Kumar",
    parentPhone: "9876501237",
    parentEmail: "mohan@example.com",
    address: "Tekkali, Andhra Pradesh",
    joinedDate: "2024-08-12",
    status: "Inside Hostel",
    outpassCount: 5,
    pendingRequests: 0,
    lastMovement: "2026-12-01T19:30:00",
    lastMovementType: "Checked In",
    emergencyContact: "9876501237",
  },
  {
    id: "STU-004",
    name: "Kiran Kumar",
    rollNo: "22CSD041",
    department: "CSD",
    year: "3rd Year",
    gender: "Male",
    hostel: "Boys Hostel - Block A",
    room: "A-205",
    bed: "Bed 3",
    phone: "9876543215",
    email: "kiran.kumar@example.com",
    parentName: "Ravi Kumar",
    parentPhone: "9876501239",
    parentEmail: "ravi@example.com",
    address: "Narasannapeta, Andhra Pradesh",
    joinedDate: "2023-08-10",
    status: "Inside Hostel",
    outpassCount: 10,
    pendingRequests: 2,
    lastMovement: "2026-12-02T07:50:00",
    lastMovementType: "Checked In",
    emergencyContact: "9876501239",
  },
  {
    id: "STU-005",
    name: "Naveen Reddy",
    rollNo: "23CSD058",
    department: "CSD",
    year: "2nd Year",
    gender: "Male",
    hostel: "Boys Hostel - Block A",
    room: "B-205",
    bed: "Bed 1",
    phone: "9876543218",
    email: "naveen.reddy@example.com",
    parentName: "Venkat Reddy",
    parentPhone: "9876501242",
    parentEmail: "venkat@example.com",
    address: "Ichchapuram, Andhra Pradesh",
    joinedDate: "2024-08-12",
    status: "Outside Hostel",
    outpassCount: 7,
    pendingRequests: 0,
    lastMovement: "2026-12-02T08:00:00",
    lastMovementType: "Checked Out",
    emergencyContact: "9876501242",
  },
  {
    id: "STU-006",
    name: "Rohit Sharma",
    rollNo: "23CSD062",
    department: "CSD",
    year: "2nd Year",
    gender: "Male",
    hostel: "Boys Hostel - Block A",
    room: "B-212",
    bed: "Bed 2",
    phone: "9876543219",
    email: "rohit.sharma@example.com",
    parentName: "Amit Sharma",
    parentPhone: "9876501243",
    parentEmail: "amit@example.com",
    address: "Visakhapatnam, Andhra Pradesh",
    joinedDate: "2024-08-12",
    status: "Inside Hostel",
    outpassCount: 3,
    pendingRequests: 0,
    lastMovement: "2026-12-01T20:00:00",
    lastMovementType: "Checked In",
    emergencyContact: "9876501243",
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

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StudentStatus({ status }) {
  const isInside = status === "Inside Hostel";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
        isInside
          ? "bg-emerald-50 text-emerald-700"
          : "bg-orange-50 text-orange-700"
      }`}
    >
      {isInside ? <CheckCircle2 size={12} /> : <DoorOpen size={12} />}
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
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-[10px] text-slate-400">{subtitle}</p>
        </div>

        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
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

function exportCSV(records) {
  const headers = [
    "Student ID",
    "Student Name",
    "Roll Number",
    "Department",
    "Year",
    "Hostel",
    "Room",
    "Bed",
    "Phone",
    "Email",
    "Parent Name",
    "Parent Phone",
    "Status",
    "Outpass Count",
    "Pending Requests",
    "Last Movement",
  ];

  const rows = records.map((item) => [
    item.id,
    item.name,
    item.rollNo,
    item.department,
    item.year,
    item.hostel,
    item.room,
    item.bed,
    item.phone,
    item.email,
    item.parentName,
    item.parentPhone,
    item.status,
    item.outpassCount,
    item.pendingRequests,
    item.lastMovement,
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
  link.download = "caretaker-student-details.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function CaretakerStudentDetails() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const term = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(term) ||
        student.rollNo.toLowerCase().includes(term) ||
        student.room.toLowerCase().includes(term) ||
        student.phone.includes(term);

      const matchesYear =
        yearFilter === "All" || student.year === yearFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesSearch && matchesYear && matchesStatus;
    });
  }, [students, search, yearFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const paginatedStudents = filteredStudents.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const insideCount = students.filter(
    (student) => student.status === "Inside Hostel"
  ).length;

  const outsideCount = students.filter(
    (student) => student.status === "Outside Hostel"
  ).length;

  const pendingCount = students.reduce(
    (total, student) => total + student.pendingRequests,
    0
  );

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      subtitle: "Students in assigned hostel",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Inside Hostel",
      value: insideCount,
      subtitle: "Currently inside",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Outside Hostel",
      value: outsideCount,
      subtitle: "Currently outside",
      icon: DoorOpen,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Pending Requests",
      value: pendingCount,
      subtitle: "Requests requiring monitoring",
      icon: ClipboardList,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setYearFilter("All");
    setStatusFilter("All");
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Users size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              Student Details
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              View student profiles and hostel occupancy information.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => exportCSV(filteredStudents)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D2F61]"
        >
          <Download size={16} />
          Export Students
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
            These are sample student records. Real student data, assigned-hostel
            access permissions and live gate movements will be connected later.
          </p>
        </div>
      </div>

      {/* ASSIGNED HOSTEL */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#123C78] to-[#24569A] p-5 text-white sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
            <Building2 size={22} />
          </div>

          <div>
            <p className="text-[10px] font-medium text-blue-100">
              CURRENTLY ASSIGNED HOSTEL
            </p>
            <h2 className="mt-1 text-base font-bold">
              Boys Hostel - Block A
            </h2>
            <p className="mt-1 text-[10px] text-blue-100">
              Caretaker monitoring dashboard
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white/10 px-4 py-3">
          <p className="text-[10px] text-blue-100">Assigned Students</p>
          <p className="mt-1 text-2xl font-bold">{students.length}</p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* OCCUPANCY SUMMARY */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Hostel Movement Overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Sample student presence distribution
            </p>
          </div>

          <span className="text-xs font-semibold text-slate-500">
            {students.length} Students
          </span>
        </div>

        <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="bg-emerald-500 transition-all"
            style={{
              width: `${students.length ? (insideCount / students.length) * 100 : 0}%`,
            }}
          />
          <div
            className="bg-orange-400 transition-all"
            style={{
              width: `${students.length ? (outsideCount / students.length) * 100 : 0}%`,
            }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs text-slate-600">
              Inside ({insideCount})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
            <span className="text-xs text-slate-600">
              Outside ({outsideCount})
            </span>
          </div>
        </div>
      </div>

      {/* STUDENT DIRECTORY */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH AND FILTERS */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Hostel Student Directory
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredStudents.length} student(s) found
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
                placeholder="Search name, roll no, room..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Academic Year
              </span>
              <select
                value={yearFilter}
                onChange={(event) => {
                  setYearFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              >
                <option value="All">All Years</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Hostel Status
              </span>
              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              >
                <option value="All">All Students</option>
                <option value="Inside Hostel">Inside Hostel</option>
                <option value="Outside Hostel">Outside Hostel</option>
              </select>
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
                  "Room Details",
                  "Contact",
                  "Outpass Activity",
                  "Hostel Status",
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
              {paginatedStudents.map((student) => (
                <tr key={student.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-slate-800">
                      {student.name}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {student.rollNo}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {student.department} · {student.year}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      Room {student.room}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {student.hostel}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {student.bed}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-medium text-slate-700">
                      {student.phone}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {student.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-slate-700">
                      {student.outpassCount} Total
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {student.pendingRequests} Pending
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <StudentStatus status={student.status} />
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      title="View student details"
                      onClick={() => setSelectedStudent(student)}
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
          {paginatedStudents.map((student) => (
            <div key={student.id} className="space-y-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                    {student.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {student.name}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {student.rollNo}
                    </p>
                  </div>
                </div>

                <StudentStatus status={student.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-[10px] text-slate-400">Room</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {student.room}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Academic Year</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {student.year}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Phone</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {student.phone}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Outpasses</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {student.outpassCount}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStudent(student)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Eye size={15} />
                View Student Profile
              </button>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedStudents.length === 0 && (
          <div className="px-5 py-16 text-center">
            <Users size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No students found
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
            {filteredStudents.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredStudents.length)}
            {" "}of {filteredStudents.length} students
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

      {/* STUDENT PROFILE MODAL */}
      {selectedStudent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-[#123C78]">
                  Student Profile
                </h2>
                <p className="mt-1 text-[10px] text-slate-400">
                  {selectedStudent.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* PROFILE HEADER */}
              <div className="flex flex-col gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-lg font-bold text-blue-700">
                    {selectedStudent.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-800">
                      {selectedStudent.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedStudent.rollNo}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {selectedStudent.department} · {selectedStudent.year}
                    </p>
                  </div>
                </div>

                <StudentStatus status={selectedStudent.status} />
              </div>

              <DetailSection
                icon={GraduationCap}
                title="Academic Information"
                items={[
                  ["Student ID", selectedStudent.id],
                  ["Roll Number", selectedStudent.rollNo],
                  ["Department", selectedStudent.department],
                  ["Academic Year", selectedStudent.year],
                  ["Gender", selectedStudent.gender],
                  ["Joining Date", formatDate(selectedStudent.joinedDate)],
                ]}
              />

              <DetailSection
                icon={Building2}
                title="Hostel and Room Information"
                items={[
                  ["Hostel", selectedStudent.hostel],
                  ["Room Number", selectedStudent.room],
                  ["Bed Allocation", selectedStudent.bed],
                  ["Current Status", selectedStudent.status],
                ]}
              />

              <DetailSection
                icon={Phone}
                title="Student Contact Information"
                items={[
                  ["Phone Number", selectedStudent.phone],
                  ["Email Address", selectedStudent.email],
                  ["Permanent Address", selectedStudent.address],
                ]}
              />

              <DetailSection
                icon={UserRound}
                title="Parent / Guardian Information"
                items={[
                  ["Parent Name", selectedStudent.parentName],
                  ["Parent Phone", selectedStudent.parentPhone],
                  ["Parent Email", selectedStudent.parentEmail],
                  ["Emergency Contact", selectedStudent.emergencyContact],
                ]}
              />

              {/* OUTPASS SUMMARY */}
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="mb-4 flex items-center gap-2">
                  <ClipboardList size={17} className="text-[#416FB5]" />
                  <h3 className="text-xs font-bold text-slate-800">
                    Outpass Activity Summary
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-blue-50 p-3">
                    <p className="text-[10px] text-blue-600">
                      Total Outpasses
                    </p>
                    <p className="mt-1 text-xl font-bold text-blue-800">
                      {selectedStudent.outpassCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50 p-3">
                    <p className="text-[10px] text-amber-600">
                      Pending Requests
                    </p>
                    <p className="mt-1 text-xl font-bold text-amber-800">
                      {selectedStudent.pendingRequests}
                    </p>
                  </div>
                </div>
              </div>

              {/* LAST MOVEMENT */}
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-[#416FB5]" />
                  <h3 className="text-xs font-bold text-slate-800">
                    Last Recorded Gate Movement
                  </h3>
                </div>

                <p className="mt-3 text-sm font-bold text-slate-700">
                  {selectedStudent.lastMovementType}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatDateTime(selectedStudent.lastMovement)}
                </p>

                <p className="mt-2 text-[10px] leading-5 text-slate-400">
                  This is sample movement data. Live gate records will be
                  available after backend integration.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="w-full rounded-xl bg-[#123C78] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0D2F61]"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CaretakerStudentDetails;
