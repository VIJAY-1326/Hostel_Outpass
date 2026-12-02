
import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  AlertTriangle,
  FileText,
  User,
  ShieldCheck,
  Trash2,
  Filter,
  Search,
  Building2,
  ArrowLeftRight,
  X,
} from "lucide-react";

import {
  getSuperAdminNotifications,
  saveSuperAdminNotifications,
} from "../../data/superAdminNotificationStore";

const getCategoryIcon = (category) => {
  switch (category) {
    case "Alert":
      return AlertTriangle;
    case "Security":
      return ShieldCheck;
    case "Users":
      return User;
    case "Hostel":
      return Building2;
    case "Gate":
      return ArrowLeftRight;
    case "Outpass":
      return FileText;
    default:
      return Bell;
  }
};

const getCategoryColor = (category, priority) => {
  if (priority === "high") {
    return "bg-red-50 text-red-600";
  }

  const colors = {
    Alert: "bg-amber-50 text-amber-600",
    Security: "bg-violet-50 text-violet-600",
    Users: "bg-blue-50 text-blue-600",
    Hostel: "bg-indigo-50 text-indigo-600",
    Gate: "bg-teal-50 text-teal-600",
    Outpass: "bg-sky-50 text-sky-600",
  };

  return colors[category] || "bg-blue-50 text-[#123C78]";
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h2>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>

        <div
          className={`rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function NotificationCard({
  item,
  onMarkRead,
  onDelete,
}) {
  const Icon = getCategoryIcon(item.category);

  return (
    <div
      className={`group flex flex-col gap-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-start sm:p-5 ${
        !item.read
          ? "border-blue-100 bg-blue-50/40"
          : "border-slate-200 bg-white hover:border-blue-100"
      }`}
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${getCategoryColor(
          item.category,
          item.priority
        )}`}
      >
        <Icon size={22} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="break-words font-bold text-slate-800">
            {item.title}
          </h3>

          {!item.read && (
            <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-700">
              New
            </span>
          )}

          {item.priority === "high" && (
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-red-600">
              Important
            </span>
          )}
        </div>

        <p className="mt-2 break-words text-sm leading-6 text-slate-600">
          {item.message}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            {item.time}
          </span>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-500">
            {item.category}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-slate-200/70 pt-3 sm:border-0 sm:pt-0">
        {!item.read && (
          <button
            onClick={() => onMarkRead(item.id)}
            title="Mark as read"
            aria-label="Mark notification as read"
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 transition-all hover:scale-105 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78] sm:p-2"
          >
            <Check size={17} />
            <span className="text-xs font-medium sm:hidden">
              Mark Read
            </span>
          </button>
        )}

        <button
          onClick={() => onDelete(item.id)}
          title="Delete notification"
          aria-label="Delete notification"
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 transition-all hover:scale-105 hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:p-2"
        >
          <Trash2 size={17} />
          <span className="text-xs font-medium sm:hidden">Delete</span>
        </button>
      </div>
    </div>
  );
}

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    setNotifications(getSuperAdminNotifications());
  }, []);

  const updateNotifications = (updated) => {
    setNotifications(updated);
    saveSuperAdminNotifications(updated);
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const readCount = notifications.length - unreadCount;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Unread" && !item.read) ||
        (filter === "Read" && item.read);

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.message.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [notifications, filter, search]);

  const markAsRead = (id) => {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item
    );

    updateNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    updateNotifications(updated);
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(
      (item) => item.id !== id
    );

    updateNotifications(updated);
  };

  const clearAll = () => {
    updateNotifications([]);
    setShowClearConfirm(false);
  };

  const stats = [
    {
      title: "Total Notifications",
      value: notifications.length,
      subtitle: "All system notifications",
      icon: Bell,
      color: "bg-blue-50 text-[#123C78]",
    },
    {
      title: "Unread Notifications",
      value: unreadCount,
      subtitle: "Requires attention",
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Read Notifications",
      value: readCount,
      subtitle: "Already viewed",
      icon: CheckCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="notifications-page min-h-full bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#123C78] transition-transform duration-300 hover:rotate-6 hover:scale-105">
              <Bell size={23} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>Super Admin</span>
                <span>/</span>
                <span className="text-[#123C78]">Notifications</span>
              </div>

              <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
                Notifications
              </h1>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Monitor important hostel management activities and alerts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0E3061] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <CheckCheck size={17} />
              Mark All as Read
            </button>

            <button
              onClick={() => setShowClearConfirm(true)}
              disabled={notifications.length === 0}
              className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <Trash2 size={17} />
              Clear All
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Search and Filter */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#123C78] focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                <Filter size={16} />
                Filter:
              </span>

              <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
                {["All", "Unread", "Read"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      filter === item
                        ? "bg-[#123C78] text-white shadow-sm"
                        : "text-slate-600 hover:bg-white hover:text-[#123C78]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notification List */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <div>
              <h2 className="font-bold text-slate-800">
                Recent Notifications
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {filteredNotifications.length} notification(s) found
              </p>
            </div>

            {unreadCount > 0 && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
                {unreadCount} unread
              </span>
            )}
          </div>

          {filteredNotifications.length > 0 ? (
            <div className="space-y-3 p-3 sm:p-5">
              {filteredNotifications.map((item) => (
                <NotificationCard
                  key={item.id}
                  item={item}
                  onMarkRead={markAsRead}
                  onDelete={deleteNotification}
                />
              ))}
            </div>
          ) : (
            <div className="px-5 py-14 text-center sm:py-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-300">
                <Bell size={32} />
              </div>

              <h3 className="mt-4 font-bold text-slate-700">
                No notifications found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing the filter or search term.
              </p>

              {(search || filter !== "All") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setFilter("All");
                  }}
                  className="mt-4 text-sm font-semibold text-[#123C78] hover:underline"
                >
                  Clear search and filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400">
          Hostel Outpass Management System · Super Admin Notifications
        </p>
      </div>

      {/* Clear All Confirmation Modal */}
      {showClearConfirm && (
        <div
          className="notification-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowClearConfirm(false);
            }
          }}
        >
          <div className="notification-modal-panel w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="mt-4 text-center text-lg font-bold text-slate-800">
              Clear All Notifications?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to delete all {notifications.length} notifications?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={clearAll}
                className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700 hover:shadow-lg"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Responsive CSS */}
      <style>{`
        .notifications-page {
          width: 100%;
          min-width: 0;
          animation: notificationPageFade 0.35s ease-out;
        }

        .notification-modal-overlay {
          animation: notificationOverlayFade 0.2s ease-out;
        }

        .notification-modal-panel {
          animation: notificationModalEnter 0.25s ease-out;
        }

        @keyframes notificationPageFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes notificationOverlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes notificationModalEnter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 640px) {
          .notifications-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .notifications-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .notifications-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .notifications-page,
          .notification-modal-overlay,
          .notification-modal-panel {
            animation: none !important;
          }

          .notifications-page *,
          .notifications-page *::before,
          .notifications-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
