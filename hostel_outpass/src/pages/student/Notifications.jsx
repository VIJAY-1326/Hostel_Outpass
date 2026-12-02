
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  Check,
  Trash2,
  Search,
  Filter,
  Clock,
  CalendarDays,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  XCircle,
  MessageSquare,
  Megaphone,
  Info,
  ChevronRight,
  Inbox,
  RotateCcw,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "Outpass Approved",
    message:
      "Your outpass request OP-2026-1042 has been approved by the Boys Hostel Admin.",
    category: "Outpass",
    type: "success",
    date: "02 Dec 2026",
    time: "10:30 AM",
    read: false,
    link: "/student/approved-outpasses",
  },
  {
    id: 2,
    title: "Parent Verification Completed",
    message:
      "Your parent OTP verification for outpass OP-2026-1042 has been successfully completed.",
    category: "Parent Verification",
    type: "success",
    date: "02 Dec 2026",
    time: "10:15 AM",
    read: false,
    link: "/student/pending-requests",
  },
  {
    id: 3,
    title: "Outpass Request Submitted",
    message:
      "Your outpass request OP-2026-1042 has been submitted successfully and is awaiting admin review.",
    category: "Outpass",
    type: "info",
    date: "02 Dec 2026",
    time: "09:45 AM",
    read: false,
    link: "/student/pending-requests",
  },
  {
    id: 4,
    title: "Gate Check-Out Recorded",
    message:
      "Your exit transaction has been recorded by Main Gate Security.",
    category: "Gate Activity",
    type: "info",
    date: "01 Dec 2026",
    time: "09:05 AM",
    read: true,
    link: "/student/history",
  },
  {
    id: 5,
    title: "Return Time Reminder",
    message:
      "Reminder: Please return to your hostel before the approved return time mentioned in your outpass.",
    category: "Reminder",
    type: "warning",
    date: "01 Dec 2026",
    time: "04:00 PM",
    read: true,
    link: "/student/late-returns",
  },
  {
    id: 6,
    title: "Gate Check-In Recorded",
    message:
      "Your return transaction has been recorded successfully by Main Gate Security.",
    category: "Gate Activity",
    type: "success",
    date: "30 Nov 2026",
    time: "06:30 PM",
    read: true,
    link: "/student/history",
  },
  {
    id: 7,
    title: "Outpass Request Rejected",
    message:
      "Your previous outpass request OP-2026-1019 was rejected. Please review the request details.",
    category: "Outpass",
    type: "danger",
    date: "28 Nov 2026",
    time: "02:20 PM",
    read: true,
    link: "/student/history",
  },
  {
    id: 8,
    title: "Hostel Announcement",
    message:
      "Students are requested to follow the hostel gate timings and carry their valid student identification.",
    category: "Announcement",
    type: "announcement",
    date: "27 Nov 2026",
    time: "11:00 AM",
    read: true,
    link: "/student/help-support",
  },
  {
    id: 9,
    title: "Profile Information Reminder",
    message:
      "Please ensure that your parent or guardian contact details are up to date for outpass verification.",
    category: "System",
    type: "info",
    date: "25 Nov 2026",
    time: "09:00 AM",
    read: true,
    link: "/student/account-settings",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Read", value: "read" },
];

const categories = [
  "All Categories",
  "Outpass",
  "Parent Verification",
  "Gate Activity",
  "Reminder",
  "Announcement",
  "System",
];

function getNotificationStyle(type) {
  const styles = {
    success: {
      icon: FileCheck,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      badge: "bg-green-50 text-green-700 border-green-100",
      label: "Success",
    },
    info: {
      icon: Info,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      badge: "bg-blue-50 text-blue-700 border-blue-100",
      label: "Information",
    },
    warning: {
      icon: AlertTriangle,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      badge: "bg-amber-50 text-amber-700 border-amber-100",
      label: "Reminder",
    },
    danger: {
      icon: XCircle,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
      badge: "bg-red-50 text-red-700 border-red-100",
      label: "Action Required",
    },
    announcement: {
      icon: Megaphone,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      badge: "bg-purple-50 text-purple-700 border-purple-100",
      label: "Announcement",
    },
  };

  return styles[type] || styles.info;
}

function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [search, setSearch] = useState("");

  const totalCount = notifications.length;
  const unreadCount = notifications.filter((item) => !item.read).length;
  const readCount = notifications.filter((item) => item.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      const matchesReadStatus =
        activeFilter === "all" ||
        (activeFilter === "unread" && !item.read) ||
        (activeFilter === "read" && item.read);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        item.category === categoryFilter;

      return matchesSearch && matchesReadStatus && matchesCategory;
    });
  }, [notifications, search, activeFilter, categoryFilter]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAsUnread = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: false } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const clearReadNotifications = () => {
    setNotifications((previous) =>
      previous.filter((item) => !item.read)
    );
  };

  const resetDemoNotifications = () => {
    setNotifications(initialNotifications);
    setActiveFilter("all");
    setCategoryFilter("All Categories");
    setSearch("");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] space-y-6">

      {/* HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/student/dashboard" className="hover:text-[#123C78]">
              Student Portal
            </Link>
            <span>/</span>
            <span className="font-medium text-[#123C78]">
              Notifications
            </span>
          </div>

          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Notifications
            </h1>

            {unreadCount > 0 && (
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                {unreadCount} New
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Stay updated about your outpass requests, gate activities and hostel announcements.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={17} />
          Mark All as Read
        </button>
      </section>

      {/* SUMMARY */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Notifications"
          value={totalCount}
          icon={Bell}
          color="bg-blue-50 text-blue-700"
        />

        <SummaryCard
          title="Unread Notifications"
          value={unreadCount}
          icon={MessageSquare}
          color="bg-orange-50 text-orange-600"
        />

        <SummaryCard
          title="Read Notifications"
          value={readCount}
          icon={CheckCheck}
          color="bg-green-50 text-green-700"
        />
      </section>

      {/* FILTERS AND LIST */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER HEADER */}
        <div className="space-y-4 border-b border-slate-100 p-4 sm:p-5">

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                All Notifications
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {filteredNotifications.length} notifications found
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={clearReadNotifications}
                disabled={readCount === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={14} />
                Clear Read
              </button>

              <button
                type="button"
                onClick={resetDemoNotifications}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={14} />
                Reset Demo
              </button>
            </div>
          </div>

          {/* FILTER TABS */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const active = activeFilter === filter.value;

              const count =
                filter.value === "all"
                  ? totalCount
                  : filter.value === "unread"
                    ? unreadCount
                    : readCount;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#123C78] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* SEARCH AND CATEGORY */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* NOTIFICATION LIST */}
        <div className="divide-y divide-slate-100">

          {filteredNotifications.map((item) => {
            const style = getNotificationStyle(item.type);
            const Icon = style.icon;

            return (
              <div
                key={item.id}
                className={`group flex gap-3 p-4 transition hover:bg-slate-50 sm:gap-4 sm:p-5 ${
                  !item.read ? "bg-blue-50/40" : "bg-white"
                }`}
              >
                {/* ICON */}
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}>
                  <Icon size={21} />
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className={`text-sm text-slate-800 ${
                      !item.read ? "font-bold" : "font-semibold"
                    }`}>
                      {item.title}
                    </h3>

                    {!item.read && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}

                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.badge}`}>
                      {style.label}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                    {item.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      {item.date}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} />
                      {item.time}
                    </span>

                    <span className="rounded-md bg-slate-100 px-2 py-1">
                      {item.category}
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">

                    <Link
                      to={item.link}
                      onClick={() => markAsRead(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-[#123C78] transition hover:bg-blue-100"
                    >
                      View Details
                      <ChevronRight size={14} />
                    </Link>

                    {item.read ? (
                      <button
                        type="button"
                        onClick={() => markAsUnread(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
                      >
                        <Bell size={13} />
                        Mark Unread
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markAsRead(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
                      >
                        <Check size={13} />
                        Mark Read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteNotification(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-xs font-semibold text-red-500 transition hover:border-red-100 hover:bg-red-50"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* EMPTY STATE */}
          {filteredNotifications.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Inbox size={30} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No Notifications Found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-400">
                There are no notifications matching your current search or filter.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("all");
                  setCategoryFilter("All Categories");
                }}
                className="mt-5 rounded-xl bg-[#123C78] px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-900"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row">
          <span>
            Showing {filteredNotifications.length} of {totalCount} notifications
          </span>
          <span>Student Notification Center</span>
        </div>
      </section>

      {/* INFORMATION */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#123C78]" />

        <div>
          <h3 className="text-sm font-bold text-[#123C78]">
            Notification Information
          </h3>

          <p className="mt-1 text-xs leading-5 text-blue-800">
            This page currently uses sample notifications and local React state. Real-time outpass, OTP, gate and announcement notifications will be connected to the backend notification service later.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
