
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

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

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

      const searchText = search.toLowerCase();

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
    if (notifications.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all notifications?"
    );

    if (confirmed) {
      updateNotifications([]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
              <Bell size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                Notifications
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Monitor important hostel management activities and alerts.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0E3061] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCheck size={17} />
              Mark All as Read
            </button>

            <button
              onClick={clearAll}
              disabled={notifications.length === 0}
              className="flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={17} />
              Clear All
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Notifications
              </p>
              <Bell className="text-[#123C78]" size={21} />
            </div>
            <h2 className="mt-3 text-2xl font-bold text-slate-800">
              {notifications.length}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              All system notifications
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Unread Notifications
              </p>
              <Bell className="text-red-500" size={21} />
            </div>
            <h2 className="mt-3 text-2xl font-bold text-red-600">
              {unreadCount}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Requires attention
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Read Notifications
              </p>
              <CheckCheck className="text-green-600" size={21} />
            </div>
            <h2 className="mt-3 text-2xl font-bold text-green-600">
              {readCount}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Already viewed
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <Filter size={16} />
                Filter:
              </span>

              {["All", "Unread", "Read"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    filter === item
                      ? "bg-[#123C78] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notification List */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-800">
              Recent Notifications
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredNotifications.length} notification(s) found
            </p>
          </div>

          {filteredNotifications.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredNotifications.map((item) => {
                const Icon = getCategoryIcon(item.category);

                return (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-start ${
                      !item.read ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        item.priority === "high"
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-[#123C78]"
                      }`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-800">
                          {item.title}
                        </h3>

                        {!item.read && (
                          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">
                            New
                          </span>
                        )}

                        {item.priority === "high" && (
                          <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                            Important
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.message}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock size={13} />
                          {item.time}
                        </span>
                        <span>{item.category}</span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {!item.read && (
                        <button
                          onClick={() => markAsRead(item.id)}
                          title="Mark as read"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-blue-50 hover:text-[#123C78]"
                        >
                          <Check size={17} />
                        </button>
                      )}

                      <button
                        onClick={() => deleteNotification(item.id)}
                        title="Delete notification"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <Bell className="mx-auto text-slate-300" size={42} />

              <h3 className="mt-3 font-semibold text-slate-700">
                No notifications found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing the filter or search term.
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-400">
          Hostel Outpass Management System · Super Admin Notifications
        </p>
      </div>
    </div>
  );
}
