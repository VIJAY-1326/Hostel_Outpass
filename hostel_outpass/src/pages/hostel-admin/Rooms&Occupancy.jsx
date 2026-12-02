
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
  Building2,
  BedDouble,
  Users,
  DoorOpen,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  MapPin,
  Layers,
  CalendarDays,
  Save,
  Activity,
  UserCheck,
  DoorClosed,
  Home,
} from "lucide-react";

const initialRooms = [
  {
    id: 1,
    block: "Boys Hostel - A",
    blockCode: "BHA",
    floor: "Ground Floor",
    room: "A-101",
    roomType: "Standard",
    capacity: 4,
    occupied: 3,
    warden: "Ramesh Kumar",
    facilities: "Attached Bathroom, Wi-Fi",
    status: "Available",
    updatedAt: "2026-12-01",
  },
  {
    id: 2,
    block: "Boys Hostel - A",
    blockCode: "BHA",
    floor: "First Floor",
    room: "A-204",
    roomType: "Standard",
    capacity: 4,
    occupied: 4,
    warden: "Ramesh Kumar",
    facilities: "Attached Bathroom, Wi-Fi",
    status: "Full",
    updatedAt: "2026-12-01",
  },
  {
    id: 3,
    block: "Boys Hostel - B",
    blockCode: "BHB",
    floor: "Ground Floor",
    room: "B-105",
    roomType: "Premium",
    capacity: 3,
    occupied: 2,
    warden: "Suresh Rao",
    facilities: "Attached Bathroom, Wi-Fi, Balcony",
    status: "Available",
    updatedAt: "2026-11-28",
  },
  {
    id: 4,
    block: "Boys Hostel - B",
    blockCode: "BHB",
    floor: "Second Floor",
    room: "B-302",
    roomType: "Standard",
    capacity: 4,
    occupied: 0,
    warden: "Suresh Rao",
    facilities: "Attached Bathroom, Wi-Fi",
    status: "Available",
    updatedAt: "2026-11-27",
  },
  {
    id: 5,
    block: "Girls Hostel - A",
    blockCode: "GHA",
    floor: "Ground Floor",
    room: "A-105",
    roomType: "Premium",
    capacity: 3,
    occupied: 3,
    warden: "Lakshmi Devi",
    facilities: "Attached Bathroom, Wi-Fi, Study Table",
    status: "Full",
    updatedAt: "2026-12-01",
  },
  {
    id: 6,
    block: "Girls Hostel - A",
    blockCode: "GHA",
    floor: "First Floor",
    room: "A-210",
    roomType: "Standard",
    capacity: 4,
    occupied: 2,
    warden: "Lakshmi Devi",
    facilities: "Attached Bathroom, Wi-Fi",
    status: "Available",
    updatedAt: "2026-11-30",
  },
  {
    id: 7,
    block: "Girls Hostel - B",
    blockCode: "GHB",
    floor: "Ground Floor",
    room: "B-110",
    roomType: "Standard",
    capacity: 4,
    occupied: 1,
    warden: "Anitha Rao",
    facilities: "Attached Bathroom, Wi-Fi",
    status: "Available",
    updatedAt: "2026-11-29",
  },
  {
    id: 8,
    block: "Girls Hostel - B",
    blockCode: "GHB",
    floor: "Second Floor",
    room: "B-215",
    roomType: "Maintenance",
    capacity: 4,
    occupied: 0,
    warden: "Anitha Rao",
    facilities: "Maintenance required",
    status: "Maintenance",
    updatedAt: "2026-11-25",
  },
];

const emptyForm = {
  block: "Boys Hostel - A",
  blockCode: "BHA",
  floor: "Ground Floor",
  room: "",
  roomType: "Standard",
  capacity: "4",
  occupied: "0",
  warden: "",
  facilities: "Attached Bathroom, Wi-Fi",
  status: "Available",
  updatedAt: new Date().toISOString().slice(0, 10),
};

const statusStyles = {
  Available: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Full: "bg-amber-50 text-amber-700 border-amber-100",
  Maintenance: "bg-rose-50 text-rose-700 border-rose-100",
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
  const styles = statusStyles[status] || statusStyles.Available;

  const Icon =
    status === "Full"
      ? Users
      : status === "Maintenance"
        ? AlertCircle
        : CheckCircle2;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${styles}`}
    >
      <Icon size={13} />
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
    rose: "bg-rose-50 text-rose-600",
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
  options,
  type = "text",
  required = false,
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

function RoomModal({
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
    ? "Room Details"
    : isEdit
      ? "Edit Room"
      : "Add New Room";

  const fieldProps = (name, label, extra = {}) => ({
    label,
    name,
    value: form[name] ?? "",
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
        aria-labelledby="room-modal-title"
        className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Hostel Room Management
            </p>
            <h2
              id="room-modal-title"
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
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
              <div>
                <p className="text-lg font-bold text-slate-900">
                  Room {form.room}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {form.block} · {form.floor}
                </p>
              </div>

              <StatusBadge status={form.status} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["Block Code", form.blockCode, Building2],
                ["Room Type", form.roomType, Home],
                ["Capacity", `${form.capacity} Beds`, BedDouble],
                ["Occupied Beds", `${form.occupied} Beds`, Users],
                [
                  "Available Beds",
                  `${Math.max(0, Number(form.capacity) - Number(form.occupied))} Beds`,
                  DoorOpen,
                ],
                ["Floor", form.floor, Layers],
                ["Warden", form.warden, UserCheck],
                ["Facilities", form.facilities, CheckCircle2],
                ["Last Updated", formatDate(form.updatedAt), CalendarDays],
              ].map(([label, value, Icon]) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                      {value || "—"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-800">
                  Room Occupancy
                </p>
                <p className="text-sm font-bold text-blue-700">
                  {form.capacity > 0
                    ? Math.round((form.occupied / form.capacity) * 100)
                    : 0}
                  %
                </p>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${
                      form.capacity > 0
                        ? Math.min(
                            100,
                            (form.occupied / form.capacity) * 100
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>

              <p className="mt-2 text-xs text-slate-500">
                {form.occupied} occupied out of {form.capacity} beds
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Close Details
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5 p-5">
            <section>
              <h3 className="mb-3 text-sm font-bold text-slate-800">
                Room Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  {...fieldProps("block", "Hostel Block", {
                    required: true,
                    options: [
                      "Boys Hostel - A",
                      "Boys Hostel - B",
                      "Girls Hostel - A",
                      "Girls Hostel - B",
                    ],
                  })}
                />

                <FormField
                  {...fieldProps("floor", "Floor", {
                    required: true,
                    options: [
                      "Ground Floor",
                      "First Floor",
                      "Second Floor",
                      "Third Floor",
                      "Fourth Floor",
                    ],
                  })}
                />

                <FormField
                  {...fieldProps("room", "Room Number", {
                    required: true,
                  })}
                />

                <FormField
                  {...fieldProps("roomType", "Room Type", {
                    options: ["Standard", "Premium", "Deluxe"],
                  })}
                />

                <FormField
                  {...fieldProps("capacity", "Bed Capacity", {
                    type: "number",
                    required: true,
                  })}
                />

                <FormField
                  {...fieldProps("occupied", "Occupied Beds", {
                    type: "number",
                    required: true,
                  })}
                />

                <FormField
                  {...fieldProps("warden", "Assigned Warden", {
                    required: true,
                  })}
                />

                <FormField
                  {...fieldProps("status", "Room Status", {
                    options: ["Available", "Full", "Maintenance"],
                  })}
                />

                <div className="sm:col-span-2">
                  <FormField
                    {...fieldProps("facilities", "Facilities")}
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
                {isEdit ? "Save Changes" : "Add Room"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function DeleteModal({ room, onCancel, onConfirm }) {
  if (!room) return null;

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
        aria-labelledby="delete-room-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <Trash2 size={23} />
        </div>

        <h2
          id="delete-room-title"
          className="mt-4 text-lg font-bold text-slate-900"
        >
          Delete Room?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Are you sure you want to delete room{" "}
          <strong className="text-slate-800">{room.room}</strong> from{" "}
          {room.block}?
        </p>

        {Number(room.occupied) > 0 && (
          <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50 p-3 text-xs text-amber-800">
            This room currently has {room.occupied} occupied bed(s). In a real
            system, reassign students before deleting the room.
          </div>
        )}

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
            Delete Room
          </button>
        </div>
      </div>
    </div>
  );
}

export default function RoomsOccupancy() {
  const [rooms, setRooms] = useState(initialRooms);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [floorFilter, setFloorFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const [modalMode, setModalMode] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const query = search.toLowerCase();

      const matchesSearch =
        room.room.toLowerCase().includes(query) ||
        room.block.toLowerCase().includes(query) ||
        room.blockCode.toLowerCase().includes(query) ||
        room.warden.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || room.block === hostelFilter;

      const matchesFloor = floorFilter === "All" || room.floor === floorFilter;

      const matchesStatus =
        statusFilter === "All" || room.status === statusFilter;

      return (
        matchesSearch &&
        matchesHostel &&
        matchesFloor &&
        matchesStatus
      );
    });
  }, [rooms, search, hostelFilter, floorFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRooms.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const paginatedRooms = filteredRooms.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const stats = useMemo(() => {
    const totalBeds = rooms.reduce(
      (sum, room) => sum + Number(room.capacity),
      0
    );

    const occupiedBeds = rooms.reduce(
      (sum, room) => sum + Number(room.occupied),
      0
    );

    const maintenanceRooms = rooms.filter(
      (room) => room.status === "Maintenance"
    ).length;

    return {
      blocks: new Set(rooms.map((room) => room.block)).size,
      rooms: rooms.length,
      beds: totalBeds,
      occupied: occupiedBeds,
      vacant: Math.max(0, totalBeds - occupiedBeds),
      maintenance: maintenanceRooms,
    };
  }, [rooms]);

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const resetFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setFloorFilter("All");
    setStatusFilter("All");
    setPage(1);
  };

  const getBlockCode = (block) => {
    const codes = {
      "Boys Hostel - A": "BHA",
      "Boys Hostel - B": "BHB",
      "Girls Hostel - A": "GHA",
      "Girls Hostel - B": "GHB",
    };

    return codes[block] || "HOSTEL";
  };

  const openAddModal = () => {
    setForm({
      ...emptyForm,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    setFormError("");
    setSelectedRoom(null);
    setModalMode("add");
  };

  const openEditModal = (room) => {
    setForm({
      ...room,
      capacity: String(room.capacity),
      occupied: String(room.occupied),
    });
    setSelectedRoom(room);
    setFormError("");
    setModalMode("edit");
  };

  const openViewModal = (room) => {
    setForm({ ...room });
    setSelectedRoom(room);
    setModalMode("view");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedRoom(null);
    setFormError("");
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => {
      const next = {
        ...previous,
        [name]: value,
      };

      if (name === "block") {
        next.blockCode = getBlockCode(value);
      }

      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    const capacity = Number(form.capacity);
    const occupied = Number(form.occupied);
    const roomNumber = form.room.trim().toLowerCase();

    if (
      !Number.isInteger(capacity) ||
      !Number.isInteger(occupied) ||
      capacity < 1 ||
      occupied < 0
    ) {
      setFormError("Enter valid positive bed capacity and occupied bed values.");
      return;
    }

    if (occupied > capacity) {
      setFormError("Occupied beds cannot exceed total bed capacity.");
      return;
    }

    const duplicateRoom = rooms.some(
      (room) =>
        room.room.trim().toLowerCase() === roomNumber &&
        room.block === form.block &&
        room.id !== selectedRoom?.id
    );

    if (duplicateRoom) {
      setFormError("This room number already exists in the selected hostel.");
      return;
    }

    let nextStatus = form.status;

    if (nextStatus !== "Maintenance") {
      nextStatus = occupied >= capacity ? "Full" : "Available";
    }

    const cleanedForm = {
      ...form,
      room: form.room.trim().toUpperCase(),
      blockCode: getBlockCode(form.block),
      capacity,
      occupied,
      warden: form.warden.trim(),
      facilities: form.facilities.trim(),
      status: nextStatus,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    if (modalMode === "edit" && selectedRoom) {
      setRooms((previous) =>
        previous.map((room) =>
          room.id === selectedRoom.id
            ? { ...room, ...cleanedForm }
            : room
        )
      );

      showMessage("Room details updated successfully.");
    } else {
      setRooms((previous) => [
        {
          ...cleanedForm,
          id: Math.max(0, ...previous.map((room) => room.id)) + 1,
        },
        ...previous,
      ]);

      setPage(1);
      showMessage("New room added successfully.");
    }

    closeModal();
  };

  const deleteRoom = () => {
    if (!deleteTarget) return;

    if (Number(deleteTarget.occupied) > 0) {
      showMessage("Cannot delete a room with occupied beds.");
      setDeleteTarget(null);
      return;
    }

    setRooms((previous) =>
      previous.filter((room) => room.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
    showMessage("Room deleted successfully.");
  };

  const exportCSV = () => {
    const headers = [
      "Hostel Block",
      "Block Code",
      "Floor",
      "Room Number",
      "Room Type",
      "Capacity",
      "Occupied Beds",
      "Vacant Beds",
      "Warden",
      "Facilities",
      "Status",
      "Last Updated",
    ];

    const rows = filteredRooms.map((room) => [
      room.block,
      room.blockCode,
      room.floor,
      room.room,
      room.roomType,
      room.capacity,
      room.occupied,
      Math.max(0, room.capacity - room.occupied),
      room.warden,
      room.facilities,
      room.status,
      room.updatedAt,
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
    anchor.download = "rooms-occupancy.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    hostelFilter !== "All",
    floorFilter !== "All",
    statusFilter !== "All",
  ].filter(Boolean).length;

  const occupancyPercentage =
    stats.beds > 0 ? Math.round((stats.occupied / stats.beds) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <Building2 size={15} />
              Hostel Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rooms & Occupancy
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Manage hostel rooms, bed allocation and occupancy status.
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
              Add Room
            </button>
          </div>
        </header>

        {/* NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Room occupancy overview
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              Sample room records are displayed for frontend testing. Student
              allocation and live occupancy updates require database
              integration.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard
            title="Hostel Blocks"
            value={stats.blocks}
            description="Registered hostel blocks"
            icon={Building2}
            color="blue"
          />

          <StatCard
            title="Total Rooms"
            value={stats.rooms}
            description="Registered room records"
            icon={DoorOpen}
            color="violet"
          />

          <StatCard
            title="Total Beds"
            value={stats.beds}
            description="Available bed capacity"
            icon={BedDouble}
            color="amber"
          />

          <StatCard
            title="Occupied Beds"
            value={stats.occupied}
            description="Currently allocated in demo"
            icon={Users}
            color="emerald"
          />

          <StatCard
            title="Vacant Beds"
            value={stats.vacant}
            description="Remaining bed capacity"
            icon={DoorClosed}
            color="rose"
          />
        </section>

        {/* OCCUPANCY SUMMARY */}

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Overall Occupancy
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Occupied beds compared with total capacity.
                </p>
              </div>

              <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">
                {occupancyPercentage}%
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-bold text-slate-900">
                  {stats.occupied}
                  <span className="ml-1 text-base font-medium text-slate-400">
                    / {stats.beds}
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Occupied beds
                </p>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold text-emerald-600">
                  {stats.vacant}
                </p>
                <p className="mt-1 text-xs text-slate-500">Vacant beds</p>
              </div>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-500"
                style={{ width: `${occupancyPercentage}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Occupied
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-200" />
                Vacant
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <AlertCircle size={22} />
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Maintenance
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Rooms needing attention
                </p>
              </div>
            </div>

            <p className="mt-5 text-3xl font-bold text-slate-900">
              {stats.maintenance}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Maintenance rooms
            </p>

            <button
              type="button"
              onClick={() => {
                setStatusFilter("Maintenance");
                setPage(1);
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              View Maintenance Rooms
            </button>
          </div>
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
                placeholder="Search room number, block code or warden..."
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
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Hostel Block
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
                  Floor
                </label>
                <select
                  value={floorFilter}
                  onChange={(event) => {
                    setFloorFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Floors</option>
                  <option value="Ground Floor">Ground Floor</option>
                  <option value="First Floor">First Floor</option>
                  <option value="Second Floor">Second Floor</option>
                  <option value="Third Floor">Third Floor</option>
                  <option value="Fourth Floor">Fourth Floor</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Room Status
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
                  <option value="Available">Available</option>
                  <option value="Full">Full</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* ROOM DIRECTORY */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Room Directory
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Room allocation and availability details.
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredRooms.length} Rooms
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Room</th>
                  <th className="px-5 py-4">Hostel Block</th>
                  <th className="px-5 py-4">Floor / Type</th>
                  <th className="px-5 py-4">Occupancy</th>
                  <th className="px-5 py-4">Warden</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRooms.map((room) => {
                  const percentage =
                    room.capacity > 0
                      ? Math.round((room.occupied / room.capacity) * 100)
                      : 0;

                  return (
                    <tr
                      key={room.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                            <BedDouble size={19} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">
                              {room.room}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {room.blockCode}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-700">
                          {room.block}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {room.floor}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {room.roomType}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="w-36">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700">
                              {room.occupied}/{room.capacity}
                            </span>
                            <span className="text-slate-400">
                              {percentage}%
                            </span>
                          </div>

                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                room.status === "Maintenance"
                                  ? "bg-rose-500"
                                  : percentage === 100
                                    ? "bg-amber-500"
                                    : "bg-blue-600"
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {room.warden}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={room.status} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openViewModal(room)}
                            title="View room"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditModal(room)}
                            title="Edit room"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
                          >
                            <Edit3 size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(room)}
                            title="Delete room"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* MOBILE ROOM CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedRooms.map((room) => {
              const percentage =
                room.capacity > 0
                  ? Math.round((room.occupied / room.capacity) * 100)
                  : 0;

              return (
                <article
                  key={room.id}
                  className="rounded-xl border border-slate-200 p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <BedDouble size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-800">
                          Room {room.room}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-400">
                          {room.block}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={room.status} />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                    <div>
                      <p className="text-[11px] text-slate-400">Floor</p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {room.floor}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400">Room Type</p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {room.roomType}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400">Capacity</p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {room.occupied} / {room.capacity} beds
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400">Warden</p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {room.warden}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600">
                        Occupancy
                      </span>
                      <span className="font-bold text-blue-700">
                        {percentage}%
                      </span>
                    </div>

                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => openViewModal(room)}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={14} /> View
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(room)}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-amber-50 hover:text-amber-700"
                    >
                      <Edit3 size={14} /> Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(room)}
                      className="flex items-center gap-1.5 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* EMPTY STATE */}

          {paginatedRooms.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Building2 size={27} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No rooms found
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

          {filteredRooms.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <strong className="text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-800">
                  {Math.min(safePage * pageSize, filteredRooms.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {filteredRooms.length}
                </strong>{" "}
                rooms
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
          Hostel Outpass Management System · Rooms & Occupancy
        </footer>
      </div>

      {/* ADD / EDIT / VIEW MODAL */}

      {modalMode && (
        <RoomModal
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
        room={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={deleteRoom}
      />
    </div>
  );
}
