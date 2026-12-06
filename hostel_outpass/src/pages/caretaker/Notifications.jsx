
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  Check,
  Trash2,
  Search,
  Filter,
  Clock,
  CalendarDays,
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  FileCheck,
  Megaphone,
  ChevronRight,
  Inbox,
  RotateCcw,
  MessageSquare,
  Mail,
} from "lucide-react";

import {
  useCaretakerNotifications,
  markCaretakerNotificationAsRead,
  markCaretakerNotificationAsUnread,
  markAllCaretakerNotificationsAsRead,
  deleteCaretakerNotification,
  clearReadCaretakerNotifications,
} from "../../data/caretakerNotificationStore";

const filters = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Read", value: "read" },
];

const categories = [
  "All Categories",
  "outpass",
  "otp",
  "gate",
  "general",
];

const getNotificationStyle = (type) => {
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
      label: "Warning",
    },
    error: {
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
};

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(date) {
  if (!date) return "--";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "--";

  return parsed.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function Notifications() {
  const navigate = useNavigate();
  const notifications = useCaretakerNotifications();

  const [activeFilter, setActiveFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");
  const [search, setSearch] = useState("");

  const totalCount = notifications.length;

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  const readCount = notifications.filter(
    (item) => item.isRead
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        item.title?.toLowerCase().includes(query) ||
        item.message?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query);

      const matchesReadStatus =
        activeFilter === "all" ||
        (activeFilter === "unread" && !item.isRead) ||
        (activeFilter === "read" && item.isRead);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        item.category?.toLowerCase() === categoryFilter;

      return (
        matchesSearch &&
        matchesReadStatus &&
        matchesCategory
      );
    });
  }, [
    notifications,
    search,
    activeFilter,
    categoryFilter,
  ]);

  const handleMarkRead = (id) => {
    markCaretakerNotificationAsRead(id);
  };

  const handleMarkUnread = (id) => {
    markCaretakerNotificationAsUnread(id);
  };

  const handleDelete = (id) => {
    deleteCaretakerNotification(id);
  };

  const handleClearRead = () => {
    if (readCount === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear all read notifications?"
    );

    if (confirmed) {
      clearReadCaretakerNotifications();
    }
  };

  const resetFilters = () => {
    setSearch("");
    setActiveFilter("all");
    setCategoryFilter("All Categories");
  };

  const handleViewDetails = (item) => {
    markCaretakerNotificationAsRead(item.id);

    if (item.link) {
      navigate(item.link);
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#F5F7FB] p-5">

      {/* HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link
              to="/caretaker/dashboard"
              className="hover:text-[#123C78]"
            >
              Caretaker Portal
            </Link>

            <ChevronRight size={13} />

            <span className="font-medium text-[#123C78]">
              Notifications
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
            Stay updated about outpass requests, parent OTP verification,
            gate activities and hostel alerts.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllCaretakerNotificationsAsRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={17} />
          Mark All as Read
        </button>
      </section>

      {/* SUMMARY CARDS */}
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

      {/* NOTIFICATION CONTENT */}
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
                onClick={handleClearRead}
                disabled={readCount === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={14} />
                Clear Read
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={14} />
                Reset Filters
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
                onChange={(event) => setSearch(event.target.value)}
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
                onChange={(event) =>
                  setCategoryFilter(event.target.value)
                }
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm capitalize text-slate-600 outline-none focus:border-[#123C78]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All Categories"
                      ? category
                      : category.toUpperCase()}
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
                  !item.isRead ? "bg-blue-50/40" : "bg-white"
                }`}
              >
                {/* ICON */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
                >
                  <Icon size={21} />
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`text-sm text-slate-800 ${
                        !item.isRead
                          ? "font-bold"
                          : "font-semibold"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {!item.isRead && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}

                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.badge}`}
                    >
                      {style.label}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                    {item.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      {formatDate(item.createdAt)}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} />
                      {formatTime(item.createdAt)}
                    </span>

                    <span className="rounded-md bg-slate-100 px-2 py-1 capitalize">
                      {item.category || "General"}
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">

                    {item.link && (
                      <button
                        type="button"
                        onClick={() => handleViewDetails(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-[#123C78] transition hover:bg-blue-100"
                      >
                        View Details
                        <ChevronRight size={14} />
                      </button>
                    )}

                    {item.isRead ? (
                      <button
                        type="button"
                        onClick={() => handleMarkUnread(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
                      >
                        <Bell size={13} />
                        Mark Unread
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
                      >
                        <Check size={13} />
                        Mark Read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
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
                onClick={resetFilters}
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

          <span>Caretaker Notification Center</span>
        </div>
      </section>
    </div>
  );
}

export default Notifications;
