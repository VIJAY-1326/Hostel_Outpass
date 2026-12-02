
import React, { useMemo, useState } from "react";
import {
  GraduationCap,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Users,
  Building2,
  CheckCircle2,
  UserX,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  Filter,
  BookOpen,
  MapPin,
} from "lucide-react";

const initialStudents = [
  {
    id: 1,
    name: "Arjun Kumar",
    rollNo: "23CSD001",
    email: "arjun@gmail.com",
    phone: "9876543210",
    parentPhone: "9876500001",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - A",
    room: "A-101",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    rollNo: "23CSD002",
    email: "priya@gmail.com",
    phone: "9876543211",
    parentPhone: "9876500002",
    department: "CSE",
    year: "3rd Year",
    hostel: "Girls Hostel - A",
    room: "A-205",
    status: "Active",
  },
  {
    id: 3,
    name: "Rahul Reddy",
    rollNo: "24ECE012",
    email: "rahul@gmail.com",
    phone: "9876543212",
    parentPhone: "9876500003",
    department: "ECE",
    year: "2nd Year",
    hostel: "Boys Hostel - B",
    room: "B-112",
    status: "Active",
  },
  {
    id: 4,
    name: "Sneha Rao",
    rollNo: "22CSD014",
    email: "sneha@gmail.com",
    phone: "9876543213",
    parentPhone: "9876500004",
    department: "CSD",
    year: "4th Year",
    hostel: "Girls Hostel - B",
    room: "B-210",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Kiran Kumar",
    rollNo: "25CSE021",
    email: "kiran@gmail.com",
    phone: "9876543214",
    parentPhone: "9876500005",
    department: "CSE",
    year: "1st Year",
    hostel: "Boys Hostel - A",
    room: "A-115",
    status: "Active",
  },
  {
    id: 6,
    name: "Meena Devi",
    rollNo: "24CSD018",
    email: "meena@gmail.com",
    phone: "9876543215",
    parentPhone: "9876500006",
    department: "CSD",
    year: "2nd Year",
    hostel: "Girls Hostel - A",
    room: "A-208",
    status: "Active",
  },
  {
    id: 7,
    name: "Ramesh Babu",
    rollNo: "23EEE009",
    email: "ramesh@gmail.com",
    phone: "9876543216",
    parentPhone: "9876500007",
    department: "EEE",
    year: "3rd Year",
    hostel: "Boys Hostel - B",
    room: "B-105",
    status: "Active",
  },
  {
    id: 8,
    name: "Ananya Singh",
    rollNo: "25CSD025",
    email: "ananya@gmail.com",
    phone: "9876543217",
    parentPhone: "9876500008",
    department: "CSD",
    year: "1st Year",
    hostel: "Girls Hostel - B",
    room: "B-215",
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  rollNo: "",
  email: "",
  phone: "",
  parentPhone: "",
  department: "CSD",
  year: "1st Year",
  hostel: "",
  room: "",
  status: "Active",
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function StatusBadge({ status }) {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        active
          ? "border-emerald-100 bg-emerald-50 text-emerald-700"
          : "border-red-100 bg-red-50 text-red-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-red-500"
        }`}
      />
      {status}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StudentCard({ student, onView, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
            {getInitials(student.name)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-slate-800">
              {student.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#416FB5]">
              {student.rollNo}
            </p>
          </div>
        </div>

        <StatusBadge status={student.status} />
      </div>

      <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5 text-sm text-slate-600">
          <Mail size={15} className="shrink-0 text-slate-400" />
          <span className="min-w-0 break-all">{student.email}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-slate-400">Department</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {student.department}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Academic Year</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {student.year}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-sm text-slate-600">
          <MapPin size={15} className="mt-0.5 shrink-0 text-slate-400" />
          <div className="min-w-0">
            <p className="font-medium">{student.hostel}</p>
            <p className="mt-0.5 text-xs text-slate-400">
              Room: {student.room}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-slate-400">Student Phone</p>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {student.phone}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Parent Phone</p>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {student.parentPhone}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-400">Student Record</span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="View student"
            aria-label={`View ${student.name}`}
            onClick={() => onView(student)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            title="Edit student"
            aria-label={`Edit ${student.name}`}
            onClick={() => onEdit(student)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-orange-50 hover:text-orange-600"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            title="Delete student"
            aria-label={`Delete ${student.name}`}
            onClick={() => onDelete(student.id)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#416FB5]">
      {children}
    </h3>
  );
}

function Students() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.rollNo.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.phone.includes(search.trim()) ||
        student.parentPhone.includes(search.trim()) ||
        student.hostel.toLowerCase().includes(query) ||
        student.room.toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === "All" ||
        student.department === departmentFilter;

      const matchesYear =
        yearFilter === "All" || student.year === yearFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesYear &&
        matchesStatus
      );
    });
  }, [
    students,
    search,
    departmentFilter,
    yearFilter,
    statusFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedStudents = filteredStudents.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveStudents = students.length - activeStudents;

  const hostelCount = new Set(
    students.map((student) => student.hostel)
  ).size;

  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setYearFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const openAddModal = () => {
    setEditingStudent(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);

    setForm({
      name: student.name,
      rollNo: student.rollNo,
      email: student.email,
      phone: student.phone,
      parentPhone: student.parentPhone,
      department: student.department,
      year: student.year,
      hostel: student.hostel,
      room: student.room,
      status: student.status,
    });

    setShowModal(true);
  };

  const closeFormModal = () => {
    setShowModal(false);
    setEditingStudent(null);
    setForm({ ...emptyForm });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const cleanedForm = {
      ...form,
      name: form.name.trim(),
      rollNo: form.rollNo.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      parentPhone: form.parentPhone.trim(),
      hostel: form.hostel.trim(),
      room: form.room.trim(),
    };

    const requiredFields = [
      cleanedForm.name,
      cleanedForm.rollNo,
      cleanedForm.email,
      cleanedForm.phone,
      cleanedForm.parentPhone,
      cleanedForm.hostel,
      cleanedForm.room,
    ];

    if (requiredFields.some((value) => !value)) {
      alert("Please fill in all required fields.");
      return;
    }

    const duplicateRollNo = students.some(
      (student) =>
        student.rollNo.toLowerCase() ===
          cleanedForm.rollNo.toLowerCase() &&
        student.id !== editingStudent?.id
    );

    if (duplicateRollNo) {
      alert("This roll number already exists.");
      return;
    }

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...cleanedForm }
            : student
        )
      );
    } else {
      setStudents((prev) => [
        {
          ...cleanedForm,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    closeFormModal();
    setCurrentPage(1);
  };

  const handleDelete = () => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== deleteId)
    );

    setDeleteId(null);
  };

  const exportCSV = () => {
    if (filteredStudents.length === 0) {
      alert("No student records available to export.");
      return;
    }

    const headers = [
      "Name",
      "Roll Number",
      "Email",
      "Phone",
      "Parent Phone",
      "Department",
      "Year",
      "Hostel",
      "Room",
      "Status",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredStudents.map((student) => [
      student.name,
      student.rollNo,
      student.email,
      student.phone,
      student.parentPhone,
      student.department,
      student.year,
      student.hostel,
      student.room,
      student.status,
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hostel-students.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: GraduationCap,
      color: "bg-blue-50 text-blue-600",
      description: "Registered student profiles",
    },
    {
      title: "Active Students",
      value: activeStudents,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
      description: "Currently active accounts",
    },
    {
      title: "Inactive Students",
      value: inactiveStudents,
      icon: UserX,
      color: "bg-red-50 text-red-600",
      description: "Inactive student accounts",
    },
    {
      title: "Hostels Represented",
      value: hostelCount,
      icon: Building2,
      color: "bg-violet-50 text-violet-600",
      description: "Hostel allocations in records",
    },
  ];

  return (
    <div className="students-page min-h-full w-full min-w-0 space-y-6 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span>Super Admin</span>
              <span>/</span>
              <span>User Management</span>
              <span>/</span>
              <span className="text-[#416FB5]">Students</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-[#123C78] sm:text-2xl lg:text-3xl">
              Student Management
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Manage student profiles, academic details and hostel allocations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
            <button
              type="button"
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
            >
              <Download size={17} />
              Export CSV
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0D2E60] hover:shadow-lg"
            >
              <Plus size={18} />
              Add Student
            </button>
          </div>
        </div>

        {/* DEMO NOTICE */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3.5 text-blue-800">
          <GraduationCap size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold">Student Directory</p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              This page currently uses sample student records. Changes are
              stored in local React state for demonstration.
            </p>
          </div>
        </div>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>

        {/* STUDENT DIRECTORY */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* FILTER BAR */}
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
                    <Users size={18} />
                  </div>

                  <h2 className="font-bold text-slate-800">
                    Student Directory
                  </h2>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {filteredStudents.length} student(s) found
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:flex-wrap">

                {/* SEARCH */}
                <div className="relative sm:col-span-2 xl:col-span-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search name, roll no..."
                    className="w-full rounded-xl border border-slate-200 py-3 pl-9 pr-3 text-sm outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100 xl:w-60"
                  />
                </div>

                {/* DEPARTMENT FILTER */}
                <select
                  aria-label="Filter by department"
                  value={departmentFilter}
                  onChange={(e) => {
                    setDepartmentFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Departments</option>
                  <option value="CSD">CSD</option>
                  <option value="CSE">CSE</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="MECH">MECH</option>
                  <option value="CIVIL">CIVIL</option>
                </select>

                {/* YEAR FILTER */}
                <select
                  aria-label="Filter by academic year"
                  value={yearFilter}
                  onChange={(e) => {
                    setYearFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Years</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>

                {/* STATUS FILTER */}
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                >
                  <Filter size={16} />
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE AND TABLET CARDS */}
          <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-2 lg:hidden sm:p-4">
            {paginatedStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onView={setViewingStudent}
                onEdit={openEditModal}
                onDelete={setDeleteId}
              />
            ))}

            {paginatedStudents.length === 0 && (
              <div className="col-span-full py-12 text-center">
                <GraduationCap
                  size={38}
                  className="mx-auto text-slate-300"
                />
                <p className="mt-3 text-sm font-semibold text-slate-600">
                  No students found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>

          {/* DESKTOP TABLE */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  {[
                    "STUDENT",
                    "ROLL NUMBER",
                    "DEPARTMENT",
                    "YEAR",
                    "HOSTEL / ROOM",
                    "CONTACT",
                    "STATUS",
                    "ACTIONS",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-4 text-[10px] font-bold tracking-wider text-slate-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    {/* STUDENT */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                          {getInitials(student.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-700">
                            {student.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* ROLL NUMBER */}
                    <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-[#123C78]">
                      {student.rollNo}
                    </td>

                    {/* DEPARTMENT */}
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700">
                        {student.department}
                      </span>
                    </td>

                    {/* YEAR */}
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                      {student.year}
                    </td>

                    {/* HOSTEL */}
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {student.hostel}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Room: {student.room}
                      </p>
                    </td>

                    {/* CONTACT */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {student.phone}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Parent: {student.parentPhone}
                      </p>
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <StatusBadge status={student.status} />
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          title="View Student"
                          aria-label={`View ${student.name}`}
                          onClick={() => setViewingStudent(student)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          title="Edit Student"
                          aria-label={`Edit ${student.name}`}
                          onClick={() => openEditModal(student)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-orange-50 hover:text-orange-600"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          title="Delete Student"
                          aria-label={`Delete ${student.name}`}
                          onClick={() => setDeleteId(student.id)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {paginatedStudents.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-14 text-center">
                      <GraduationCap
                        size={38}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 text-sm font-semibold text-slate-600">
                        No students found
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

          {/* PAGINATION */}
          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredStudents.length === 0
                  ? 0
                  : (safePage - 1) * pageSize + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-slate-700">
                {Math.min(safePage * pageSize, filteredStudents.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">
                {filteredStudents.length}
              </span>{" "}
              students
            </p>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                aria-label="Previous page"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="min-w-[75px] rounded-xl bg-[#123C78] px-3 py-2.5 text-center text-xs font-semibold text-white">
                {safePage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                aria-label="Next page"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>

        <p className="text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Records · Demo Data
        </p>
      </div>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="student-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeFormModal();
          }}
        >
          <div className="student-modal-panel my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
                    {editingStudent ? (
                      <Pencil size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </div>

                  <h2 className="text-base font-bold text-[#123C78] sm:text-lg">
                    {editingStudent ? "Edit Student" : "Add New Student"}
                  </h2>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Enter student academic and hostel information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Close form"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="max-h-[calc(100vh-130px)] space-y-5 overflow-y-auto p-4 sm:p-6"
            >
              {/* PERSONAL INFORMATION */}
              <div>
                <SectionTitle>
                  <Users size={15} />
                  Personal Information
                </SectionTitle>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Full Name *" className="sm:col-span-2">
                    <input
                      required
                      autoFocus
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter student name"
                      className={fieldClass}
                    />
                  </FormField>

                  <FormField label="Roll Number *">
                    <input
                      required
                      value={form.rollNo}
                      onChange={(e) =>
                        setForm({ ...form, rollNo: e.target.value })
                      }
                      placeholder="Enter roll number"
                      className={fieldClass}
                    />
                  </FormField>

                  <FormField label="Email Address *">
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="student@email.com"
                      className={fieldClass}
                    />
                  </FormField>

                  <FormField label="Student Phone *">
                    <input
                      required
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                        })
                      }
                      placeholder="10 digit phone number"
                      className={fieldClass}
                    />
                  </FormField>

                  <FormField label="Parent Phone Number *">
                    <input
                      required
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={form.parentPhone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          parentPhone: e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10),
                        })
                      }
                      placeholder="Parent contact number"
                      className={fieldClass}
                    />
                  </FormField>
                </div>
              </div>

              {/* ACADEMIC INFORMATION */}
              <div className="border-t border-slate-100 pt-5">
                <SectionTitle>
                  <BookOpen size={15} />
                  Academic Information
                </SectionTitle>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Department *">
                    <select
                      required
                      value={form.department}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          department: e.target.value,
                        })
                      }
                      className={fieldClass}
                    >
                      <option value="CSD">CSD</option>
                      <option value="CSE">CSE</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="MECH">MECH</option>
                      <option value="CIVIL">CIVIL</option>
                    </select>
                  </FormField>

                  <FormField label="Academic Year *">
                    <select
                      required
                      value={form.year}
                      onChange={(e) =>
                        setForm({ ...form, year: e.target.value })
                      }
                      className={fieldClass}
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </FormField>
                </div>
              </div>

              {/* HOSTEL ALLOCATION */}
              <div className="border-t border-slate-100 pt-5">
                <SectionTitle>
                  <Building2 size={15} />
                  Hostel Allocation
                </SectionTitle>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Hostel Block *">
                    <input
                      required
                      value={form.hostel}
                      onChange={(e) =>
                        setForm({ ...form, hostel: e.target.value })
                      }
                      placeholder="Example: Boys Hostel - A"
                      className={fieldClass}
                    />
                  </FormField>

                  <FormField label="Room Number *">
                    <input
                      required
                      value={form.room}
                      onChange={(e) =>
                        setForm({ ...form, room: e.target.value })
                      }
                      placeholder="Example: A-101"
                      className={fieldClass}
                    />
                  </FormField>

                  <FormField label="Account Status" className="sm:col-span-2">
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                      }
                      className={fieldClass}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </FormField>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end sm:gap-3">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2E60]"
                >
                  {editingStudent ? "Save Changes" : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW STUDENT MODAL */}
      {viewingStudent && (
        <div
          className="student-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setViewingStudent(null);
          }}
        >
          <div className="student-modal-panel my-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#123C78]">
                  Student Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Student profile information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewingStudent(null)}
                aria-label="Close student details"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center rounded-2xl bg-slate-50 p-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {getInitials(viewingStudent.name)}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingStudent.name}
              </h3>

              <p className="mt-1 text-sm font-semibold text-[#416FB5]">
                {viewingStudent.rollNo}
              </p>

              <div className="mt-3">
                <StatusBadge status={viewingStudent.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {[
                ["Email", viewingStudent.email, Mail],
                ["Student Phone", viewingStudent.phone, Phone],
                ["Parent Phone", viewingStudent.parentPhone, Phone],
                ["Department", viewingStudent.department, BookOpen],
                ["Academic Year", viewingStudent.year, GraduationCap],
                ["Hostel", viewingStudent.hostel, Building2],
                ["Room", viewingStudent.room, MapPin],
              ].map(([label, value, Icon]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Icon size={15} />
                    {label}
                  </div>

                  <span className="max-w-[60%] break-all text-right text-sm font-semibold text-slate-700">
                    {value || "Not provided"}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setViewingStudent(null)}
              className="mt-6 w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition hover:bg-[#0D2E60]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div
          className="student-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteId(null);
          }}
        >
          <div className="student-modal-panel w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Delete Student?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete this student from the demo list?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Student
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOCAL ANIMATIONS */}
      <style>{`
        .students-page {
          animation: studentsPageEnter 0.35s ease-out;
        }

        .student-modal-backdrop {
          animation: studentBackdropEnter 0.2s ease-out;
        }

        .student-modal-panel {
          animation: studentModalEnter 0.25s ease-out;
        }

        @keyframes studentsPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes studentBackdropEnter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes studentModalEnter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .students-page,
          .student-modal-backdrop,
          .student-modal-panel {
            animation: none !important;
          }

          .students-page *,
          .students-page *::before,
          .students-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Students;
