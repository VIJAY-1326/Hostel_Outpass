
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  Eye,
  Edit3,
  Trash2,
  X,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  BedDouble,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  User,
  Building2,
  Hash,
  Save,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

const initialStudents = [
  {
    id: 1,
    name: "Arjun Kumar",
    rollNo: "22CS101",
    email: "arjun.kumar@example.com",
    phone: "9876543210",
    gender: "Male",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - A",
    room: "A-204",
    bed: "Bed 1",
    guardian: "Ramesh Kumar",
    guardianPhone: "9876543211",
    address: "Srikakulam, Andhra Pradesh",
    joinDate: "2024-08-10",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    rollNo: "22CS115",
    email: "priya.sharma@example.com",
    phone: "9876543212",
    gender: "Female",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - A",
    room: "A-105",
    bed: "Bed 2",
    guardian: "Suresh Sharma",
    guardianPhone: "9876543213",
    address: "Visakhapatnam, Andhra Pradesh",
    joinDate: "2024-08-12",
    status: "Active",
  },
  {
    id: 3,
    name: "Rahul Reddy",
    rollNo: "22CS120",
    email: "rahul.reddy@example.com",
    phone: "9876543214",
    gender: "Male",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - B",
    room: "B-302",
    bed: "Bed 1",
    guardian: "Ravi Reddy",
    guardianPhone: "9876543215",
    address: "Rajam, Andhra Pradesh",
    joinDate: "2024-08-15",
    status: "Active",
  },
  {
    id: 4,
    name: "Sneha Rao",
    rollNo: "22CS132",
    email: "sneha.rao@example.com",
    phone: "9876543216",
    gender: "Female",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - B",
    room: "B-210",
    bed: "Bed 1",
    guardian: "Mohan Rao",
    guardianPhone: "9876543217",
    address: "Vizianagaram, Andhra Pradesh",
    joinDate: "2024-08-18",
    status: "Active",
  },
  {
    id: 5,
    name: "Kiran Kumar",
    rollNo: "22CS145",
    email: "kiran.kumar@example.com",
    phone: "9876543218",
    gender: "Male",
    department: "Information Technology",
    year: "2nd Year",
    hostel: "Boys Hostel - A",
    room: "A-108",
    bed: "Bed 3",
    guardian: "Krishna Kumar",
    guardianPhone: "9876543219",
    address: "Srikakulam, Andhra Pradesh",
    joinDate: "2025-08-10",
    status: "Active",
  },
  {
    id: 6,
    name: "Meena Devi",
    rollNo: "22CS150",
    email: "meena.devi@example.com",
    phone: "9876543220",
    gender: "Female",
    department: "Data Science",
    year: "2nd Year",
    hostel: "Girls Hostel - A",
    room: "A-301",
    bed: "Bed 2",
    guardian: "Ramesh Devi",
    guardianPhone: "9876543221",
    address: "Tekkali, Andhra Pradesh",
    joinDate: "2025-08-12",
    status: "Active",
  },
  {
    id: 7,
    name: "Suresh Kumar",
    rollNo: "22CS142",
    email: "suresh.kumar@example.com",
    phone: "9876543222",
    gender: "Male",
    department: "Electronics",
    year: "2nd Year",
    hostel: "Boys Hostel - B",
    room: "B-110",
    bed: "Bed 2",
    guardian: "Narasimha Kumar",
    guardianPhone: "9876543223",
    address: "Palasa, Andhra Pradesh",
    joinDate: "2025-08-15",
    status: "Inactive",
  },
  {
    id: 8,
    name: "Divya Lakshmi",
    rollNo: "22CS138",
    email: "divya.lakshmi@example.com",
    phone: "9876543224",
    gender: "Female",
    department: "Computer Science",
    year: "2nd Year",
    hostel: "Girls Hostel - B",
    room: "B-215",
    bed: "Bed 3",
    guardian: "Venkatesh",
    guardianPhone: "9876543225",
    address: "Narasannapeta, Andhra Pradesh",
    joinDate: "2025-08-18",
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  rollNo: "",
  email: "",
  phone: "",
  gender: "Male",
  department: "Computer Science",
  year: "1st Year",
  hostel: "Boys Hostel - A",
  room: "",
  bed: "Bed 1",
  guardian: "",
  guardianPhone: "",
  address: "",
  joinDate: "",
  status: "Active",
};

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Inactive: "bg-slate-100 text-slate-600 border-slate-200",
};

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Inactive
      }`}
    >
      {status === "Active" ? (
        <CheckCircle2 size={13} />
      ) : (
        <UserX size={13} />
      )}
      {status}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${colors[color]}`}
        >
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  options,
  placeholder,
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-600">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>

      {options ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />
      )}
    </div>
  );
}

function StudentModal({
  mode,
  form,
  onChange,
  onClose,
  onSubmit,
  error,
}) {
  const isView = mode === "view";
  const isEdit = mode === "edit";

  const heading = isView
    ? "Student Details"
    : isEdit
      ? "Edit Student"
      : "Add New Student";

  const fieldProps = (name, label, extra = {}) => ({
    label,
    name,
    value: form[name] || "",
    onChange,
    ...extra,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-modal-title"
        className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Hostel Student Management
            </p>
            <h2
              id="student-modal-title"
              className="mt-1 text-lg font-bold text-slate-900"
            >
              {heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {isView ? (
          <div className="space-y-5 p-5">
            <div className="flex flex-wrap items-center gap-4 rounded-xl bg-slate-50 p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-lg font-bold text-blue-700">
                {form.name
                  ?.split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-slate-900">
                  {form.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {form.rollNo} · {form.department}
                </p>
              </div>

              <StatusBadge status={form.status} />
            </div>

            <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
              {[
                ["Email", form.email, Mail],
                ["Phone", form.phone, Phone],
                ["Gender", form.gender, User],
                ["Academic Year", form.year, GraduationCap],
                ["Hostel", form.hostel, Building2],
                ["Room / Bed", `${form.room} · ${form.bed}`, BedDouble],
                ["Guardian", form.guardian, Users],
                ["Guardian Phone", form.guardianPhone, Phone],
                ["Joining Date", formatDate(form.joinDate), CalendarDays],
                ["Address", form.address, MapPin],
              ].map(([label, value, Icon]) => (
                <div key={label} className="flex items-start gap-3 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                      {value || "—"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5 p-5">
            <section>
              <h3 className="mb-3 text-sm font-bold text-slate-800">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  {...fieldProps("name", "Full Name", { required: true })}
                />
                <FormField
                  {...fieldProps("rollNo", "Roll Number", {
                    required: true,
                  })}
                />
                <FormField
                  {...fieldProps("email", "Email Address", {
                    type: "email",
                    required: true,
                  })}
                />
                <FormField
                  {...fieldProps("phone", "Phone Number", {
                    required: true,
                    placeholder: "10-digit mobile number",
                  })}
                />
                <FormField
                  {...fieldProps("gender", "Gender", {
                    options: ["Male", "Female", "Other"],
                  })}
                />
                <FormField
                  {...fieldProps("department", "Department", {
                    options: [
                      "Computer Science",
                      "Data Science",
                      "Information Technology",
                      "Electronics",
                      "Mechanical",
                      "Civil",
                    ],
                  })}
                />
                <FormField
                  {...fieldProps("year", "Academic Year", {
                    options: [
                      "1st Year",
                      "2nd Year",
                      "3rd Year",
                      "4th Year",
                    ],
                  })}
                />
                <FormField
                  {...fieldProps("status", "Student Status", {
                    options: ["Active", "Inactive"],
                  })}
                />
              </div>
            </section>

            <section className="border-t border-slate-100 pt-4">
              <h3 className="mb-3 text-sm font-bold text-slate-800">
                Hostel & Room Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  {...fieldProps("hostel", "Hostel", {
                    options: [
                      "Boys Hostel - A",
                      "Boys Hostel - B",
                      "Girls Hostel - A",
                      "Girls Hostel - B",
                    ],
                  })}
                />
                <FormField {...fieldProps("room", "Room Number", { required: true })} />
                <FormField
                  {...fieldProps("bed", "Bed", {
                    options: ["Bed 1", "Bed 2", "Bed 3", "Bed 4"],
                  })}
                />
                <FormField
                  {...fieldProps("joinDate", "Joining Date", {
                    type: "date",
                    required: true,
                  })}
                />
              </div>
            </section>

            <section className="border-t border-slate-100 pt-4">
              <h3 className="mb-3 text-sm font-bold text-slate-800">
                Guardian Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  {...fieldProps("guardian", "Guardian Name", {
                    required: true,
                  })}
                />
                <FormField
                  {...fieldProps("guardianPhone", "Guardian Phone", {
                    required: true,
                  })}
                />
                <div className="sm:col-span-2">
                  <FormField
                    {...fieldProps("address", "Permanent Address", {
                      required: true,
                    })}
                  />
                </div>
              </div>
            </section>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 p-3 text-sm text-rose-700">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Save size={17} />
                {isEdit ? "Save Changes" : "Add Student"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function DeleteModal({ student, onCancel, onConfirm }) {
  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-student-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <Trash2 size={23} />
        </div>

        <h2
          id="delete-student-title"
          className="mt-4 text-lg font-bold text-slate-900"
        >
          Delete Student?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Are you sure you want to delete{" "}
          <strong className="text-slate-800">{student.name}</strong> (
          {student.rollNo}) from this demo list?
        </p>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HostelStudents() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const [modalMode, setModalMode] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.rollNo.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.phone.includes(query) ||
        student.room.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || student.hostel === hostelFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        student.department === departmentFilter;

      const matchesYear = yearFilter === "All" || student.year === yearFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return (
        matchesSearch &&
        matchesHostel &&
        matchesDepartment &&
        matchesYear &&
        matchesStatus
      );
    });
  }, [
    students,
    search,
    hostelFilter,
    departmentFilter,
    yearFilter,
    statusFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedStudents = filteredStudents.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const stats = {
    total: students.length,
    boys: students.filter((student) => student.gender === "Male").length,
    girls: students.filter((student) => student.gender === "Female").length,
    active: students.filter((student) => student.status === "Active").length,
  };

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const resetFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setDepartmentFilter("All");
    setYearFilter("All");
    setStatusFilter("All");
    setPage(1);
  };

  const openAddModal = () => {
    setForm({
      ...emptyForm,
      joinDate: new Date().toISOString().slice(0, 10),
    });
    setFormError("");
    setModalMode("add");
    setSelectedStudent(null);
  };

  const openEditModal = (student) => {
    setForm({ ...student });
    setSelectedStudent(student);
    setFormError("");
    setModalMode("edit");
  };

  const openViewModal = (student) => {
    setForm({ ...student });
    setSelectedStudent(student);
    setModalMode("view");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedStudent(null);
    setFormError("");
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    const normalizedRoll = form.rollNo.trim().toLowerCase();
    const normalizedEmail = form.email.trim().toLowerCase();

    if (
      !/^[A-Za-z0-9-]+$/.test(form.rollNo.trim()) ||
      !/^\d{10}$/.test(form.phone.trim()) ||
      !/^\d{10}$/.test(form.guardianPhone.trim())
    ) {
      setFormError(
        "Enter a valid roll number and 10-digit student and guardian phone numbers."
      );
      return;
    }

    const duplicateRoll = students.some(
      (student) =>
        student.rollNo.trim().toLowerCase() === normalizedRoll &&
        student.id !== selectedStudent?.id
    );

    if (duplicateRoll) {
      setFormError("This roll number is already registered.");
      return;
    }

    const duplicateEmail = students.some(
      (student) =>
        student.email.trim().toLowerCase() === normalizedEmail &&
        student.id !== selectedStudent?.id
    );

    if (duplicateEmail) {
      setFormError("This email address is already registered.");
      return;
    }

    const cleanedForm = {
      ...form,
      name: form.name.trim(),
      rollNo: form.rollNo.trim().toUpperCase(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      guardian: form.guardian.trim(),
      guardianPhone: form.guardianPhone.trim(),
      room: form.room.trim(),
      address: form.address.trim(),
    };

    if (modalMode === "edit" && selectedStudent) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === selectedStudent.id
            ? { ...student, ...cleanedForm }
            : student
        )
      );

      showMessage("Student details updated successfully.");
    } else {
      setStudents((previous) => [
        {
          ...cleanedForm,
          id: Math.max(0, ...previous.map((student) => student.id)) + 1,
        },
        ...previous,
      ]);

      setPage(1);
      showMessage("New student added successfully.");
    }

    closeModal();
  };

  const deleteStudent = () => {
    if (!deleteTarget) return;

    setStudents((previous) =>
      previous.filter((student) => student.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
    showMessage("Student deleted from demo records.");
  };

  const exportCSV = () => {
    const headers = [
      "Name",
      "Roll Number",
      "Email",
      "Phone",
      "Gender",
      "Department",
      "Year",
      "Hostel",
      "Room",
      "Bed",
      "Guardian",
      "Guardian Phone",
      "Address",
      "Joining Date",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.name,
      student.rollNo,
      student.email,
      student.phone,
      student.gender,
      student.department,
      student.year,
      student.hostel,
      student.room,
      student.bed,
      student.guardian,
      student.guardianPhone,
      student.address,
      student.joinDate,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "hostel-students.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    hostelFilter !== "All",
    departmentFilter !== "All",
    yearFilter !== "All",
    statusFilter !== "All",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <Users size={15} />
              Hostel Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Hostel Students
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Manage student profiles, room allocations and hostel records.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportCSV}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:flex-none"
            >
              <Download size={17} />
              Export CSV
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:flex-none"
            >
              <Plus size={18} />
              Add Student
            </button>
          </div>
        </header>

        {/* NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Student management
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              This page uses sample frontend records. Add, edit and delete
              actions update local React state only; connect your database for
              permanent student records.
            </p>
          </div>
        </div>

        {/* STATS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Students"
            value={stats.total}
            description="Registered hostel students"
            icon={UsersRound}
            color="blue"
          />

          <StatCard
            title="Boys Students"
            value={stats.boys}
            description="Male student records"
            icon={Users}
            color="violet"
          />

          <StatCard
            title="Girls Students"
            value={stats.girls}
            description="Female student records"
            icon={GraduationCap}
            color="amber"
          />

          <StatCard
            title="Active Students"
            value={stats.active}
            description="Currently active records"
            icon={UserCheck}
            color="emerald"
          />
        </section>

        {/* SUCCESS MESSAGE */}

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 size={17} />
            {message}
          </div>
        )}

        {/* SEARCH AND FILTERS */}

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search student name, roll number, email or room..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  showFilters || activeFilterCount
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Filter size={17} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Hostel
                </label>
                <select
                  value={hostelFilter}
                  onChange={(event) => {
                    setHostelFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Hostels</option>
                  <option value="Boys Hostel - A">Boys Hostel - A</option>
                  <option value="Boys Hostel - B">Boys Hostel - B</option>
                  <option value="Girls Hostel - A">Girls Hostel - A</option>
                  <option value="Girls Hostel - B">Girls Hostel - B</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Department
                </label>
                <select
                  value={departmentFilter}
                  onChange={(event) => {
                    setDepartmentFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Departments</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Academic Year
                </label>
                <select
                  value={yearFilter}
                  onChange={(event) => {
                    setYearFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Years</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Student Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* STUDENT TABLE */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Student Directory
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Student profiles and room allocation information.
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredStudents.length} Students
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Roll Number</th>
                  <th className="px-5 py-4">Department / Year</th>
                  <th className="px-5 py-4">Hostel / Room</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                          {student.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {student.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-blue-700">
                        {student.rollNo}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {student.gender}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {student.department}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {student.year}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {student.hostel}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Room {student.room} · {student.bed}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {student.phone}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {student.guardian}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={student.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openViewModal(student)}
                          title="View student"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditModal(student)}
                          title="Edit student"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
                        >
                          <Edit3 size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(student)}
                          title="Delete student"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedStudents.map((student) => (
              <article
                key={student.id}
                className="rounded-xl border border-slate-200 p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                      {student.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {student.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {student.rollNo}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={student.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Department</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {student.department}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Academic Year</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {student.year}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Hostel</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {student.hostel}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Room / Bed</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {student.room} / {student.bed}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Phone</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {student.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Guardian</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {student.guardian}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openViewModal(student)}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Eye size={14} /> View
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(student)}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-amber-50 hover:text-amber-700"
                  >
                    <Edit3 size={14} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(student)}
                    className="flex items-center gap-1.5 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedStudents.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Users size={27} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No students found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* PAGINATION */}

          {filteredStudents.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <strong className="text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-800">
                  {Math.min(safePage * pageSize, filteredStudents.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {filteredStudents.length}
                </strong>{" "}
                students
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() =>
                    setPage((previous) => Math.max(1, previous - 1))
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={17} />
                </button>

                <span className="px-2 text-sm font-semibold text-slate-700">
                  {safePage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setPage((previous) =>
                      Math.min(totalPages, previous + 1)
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>

        <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Hostel Students
        </footer>
      </div>

      {/* ADD / EDIT / VIEW MODAL */}

      {modalMode && (
        <StudentModal
          mode={modalMode}
          form={form}
          onChange={handleFormChange}
          onClose={closeModal}
          onSubmit={handleSubmit}
          error={formError}
        />
      )}

      {/* DELETE CONFIRMATION */}

      <DeleteModal
        student={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={deleteStudent}
      />
    </div>
  );
}
