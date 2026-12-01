
import { useMemo, useState } from "react";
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
  const [form, setForm] = useState(emptyForm);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  // FILTER STUDENTS
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.rollNo.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.phone.includes(search) ||
        student.hostel.toLowerCase().includes(query);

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

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // STATISTICS
  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveStudents = students.length - activeStudents;

  const hostelCount = new Set(
    students.map((student) => student.hostel)
  ).size;

  const openAddModal = () => {
    setEditingStudent(null);
    setForm(emptyForm);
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

  // SAVE STUDENT
  const handleSave = (e) => {
    e.preventDefault();

    const duplicateRollNo = students.some(
      (student) =>
        student.rollNo.toLowerCase() === form.rollNo.toLowerCase() &&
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
            ? { ...student, ...form }
            : student
        )
      );
    } else {
      setStudents((prev) => [
        {
          ...form,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setShowModal(false);
    setEditingStudent(null);
    setForm(emptyForm);
    setCurrentPage(1);
  };

  // DELETE STUDENT
  const handleDelete = () => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== deleteId)
    );
    setDeleteId(null);
  };

  // CSV EXPORT
  const exportCSV = () => {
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

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hostel-students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Super Admin</span>
            <span>/</span>
            <span className="text-[#416FB5]">User Management</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#123C78]">
            Student Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage student profiles, academic details and hostel allocations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D2E60]"
          >
            <Plus size={17} />
            Add Student
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Students",
            value: students.length,
            icon: GraduationCap,
            color: "blue",
          },
          {
            title: "Active Students",
            value: activeStudents,
            icon: CheckCircle2,
            color: "green",
          },
          {
            title: "Inactive Students",
            value: inactiveStudents,
            icon: UserX,
            color: "red",
          },
          {
            title: "Hostels Represented",
            value: hostelCount,
            icon: Building2,
            color: "violet",
          },
        ].map((card) => {
          const Icon = card.icon;

          const colors = {
            blue: "bg-blue-50 text-blue-600",
            green: "bg-green-50 text-green-600",
            red: "bg-red-50 text-red-600",
            violet: "bg-violet-50 text-violet-600",
          };

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[card.color]}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-800">
                {card.value}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Demo student records
              </p>
            </div>
          );
        })}
      </div>

      {/* STUDENT DIRECTORY */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Student Directory
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredStudents.length} students found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search name, roll no..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#416FB5] sm:w-56"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Departments</option>
              <option value="CSD">CSD</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
            </select>

            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Years</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr>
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
                  className="transition hover:bg-slate-50"
                >
                  {/* STUDENT */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                        {student.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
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
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#123C78]">
                    {student.rollNo}
                  </td>

                  {/* DEPARTMENT */}
                  <td className="px-5 py-4">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      {student.department}
                    </span>
                  </td>

                  {/* YEAR */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                    {student.year}
                  </td>

                  {/* HOSTEL */}
                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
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
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      student.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        student.status === "Active"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`} />

                      {student.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        title="View Student"
                        onClick={() => setViewingStudent(student)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit Student"
                        onClick={() => openEditModal(student)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete Student"
                        onClick={() => setDeleteId(student.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedStudents.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-14 text-center">
                    <GraduationCap
                      size={34}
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
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredStudents.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(
              currentPage * pageSize,
              filteredStudents.length
            )}
            {" "}of {filteredStudents.length} students
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="rounded-lg bg-[#123C78] px-3 py-2 text-xs font-semibold text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#123C78]">
                  {editingStudent ? "Edit Student" : "Add New Student"}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Enter student academic and hostel information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-6">

              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#416FB5]">
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Full Name *
                    </label>

                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter student name"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Roll Number *
                    </label>

                    <input
                      required
                      value={form.rollNo}
                      onChange={(e) =>
                        setForm({ ...form, rollNo: e.target.value })
                      }
                      placeholder="Enter roll number"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Email Address *
                    </label>

                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="student@email.com"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Student Phone *
                    </label>

                    <input
                      required
                      type="tel"
                      pattern="[0-9]{10}"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="10 digit phone number"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Parent Phone Number *
                    </label>

                    <input
                      required
                      type="tel"
                      pattern="[0-9]{10}"
                      value={form.parentPhone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          parentPhone: e.target.value,
                        })
                      }
                      placeholder="Parent contact number"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#416FB5]">
                  Academic Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Department *
                    </label>

                    <select
                      value={form.department}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          department: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    >
                      <option value="CSD">CSD</option>
                      <option value="CSE">CSE</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="MECH">MECH</option>
                      <option value="CIVIL">CIVIL</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Academic Year *
                    </label>

                    <select
                      value={form.year}
                      onChange={(e) =>
                        setForm({ ...form, year: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#416FB5]">
                  Hostel Allocation
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Hostel Block *
                    </label>

                    <input
                      required
                      value={form.hostel}
                      onChange={(e) =>
                        setForm({ ...form, hostel: e.target.value })
                      }
                      placeholder="Example: Boys Hostel - A"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Room Number *
                    </label>

                    <input
                      required
                      value={form.room}
                      onChange={(e) =>
                        setForm({ ...form, room: e.target.value })
                      }
                      placeholder="Example: A-101"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Account Status
                    </label>

                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123C78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D2E60]"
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#123C78]">
                Student Details
              </h2>

              <button
                onClick={() => setViewingStudent(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {viewingStudent.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingStudent.name}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {viewingStudent.rollNo}
              </p>

              <span className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold ${
                viewingStudent.status === "Active"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}>
                {viewingStudent.status}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                ["Email", viewingStudent.email],
                ["Student Phone", viewingStudent.phone],
                ["Parent Phone", viewingStudent.parentPhone],
                ["Department", viewingStudent.department],
                ["Academic Year", viewingStudent.year],
                ["Hostel", viewingStudent.hostel],
                ["Room", viewingStudent.room],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-3 border-b border-slate-100 pb-3"
                >
                  <span className="text-xs text-slate-400">
                    {label}
                  </span>

                  <span className="text-right text-sm font-semibold text-slate-700">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setViewingStudent(null)}
              className="mt-6 w-full rounded-lg bg-[#123C78] py-3 text-sm font-semibold text-white hover:bg-[#0D2E60]"
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Delete Student?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to delete this student from the demo list?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>

          </div>
        </div>
      )}

      <p className="text-center text-xs text-slate-400">
        Hostel Outpass Management System · Student Records · Demo Data
      </p>

    </div>
  );
}

export default Students;
