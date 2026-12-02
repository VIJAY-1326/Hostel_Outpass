
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "caretaker_notifications";

const initialNotifications = [
  {
    id: "CTN-001",
    title: "New Outpass Request",
    message:
      "A new outpass request has been submitted by Rahul Kumar. Please review the request.",
    type: "info",
    category: "outpass",
    link: "/caretaker/outpass-requests",
    isRead: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "CTN-002",
    title: "Parent OTP Verified",
    message:
      "Parent OTP verification has been completed for student Priya Sharma.",
    type: "success",
    category: "otp",
    link: "/caretaker/otp-verification",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: "CTN-003",
    title: "Late Return Alert",
    message:
      "A student has not returned to the hostel within the expected return time.",
    type: "warning",
    category: "gate",
    link: "/caretaker/late-return-monitoring",
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: "CTN-004",
    title: "Outpass Approved",
    message:
      "The outpass request for Ananya has been approved by the hostel administration.",
    type: "success",
    category: "outpass",
    link: "/caretaker/approval-history",
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "CTN-005",
    title: "Gate Entry Recorded",
    message:
      "A student entry transaction has been recorded successfully at the main gate.",
    type: "info",
    category: "gate",
    link: "/caretaker/gate-transactions",
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];

function loadNotifications() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored !== null) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialNotifications)
    );

    return initialNotifications;
  } catch (error) {
    console.error("Unable to load caretaker notifications:", error);
    return initialNotifications;
  }
}

let notifications = loadNotifications();
const listeners = new Set();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function saveNotifications() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  } catch (error) {
    console.error("Unable to save caretaker notifications:", error);
  }

  emitChange();
}

function subscribe(listener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return notifications;
}

function handleStorageChange(event) {
  if (event.key === STORAGE_KEY) {
    notifications = loadNotifications();
    emitChange();
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", handleStorageChange);
}

export function useCaretakerNotifications() {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  );
}

export function addCaretakerNotification({
  title,
  message,
  type = "info",
  category = "general",
  link = null,
  metadata = {},
}) {
  const newNotification = {
    id: `CTN-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    message,
    type,
    category,
    link,
    metadata,
    isRead: false,
    createdAt: new Date().toISOString(),
  };

  notifications = [newNotification, ...notifications];
  saveNotifications();

  return newNotification;
}

export function markCaretakerNotificationAsRead(id) {
  notifications = notifications.map((item) =>
    item.id === id ? { ...item, isRead: true } : item
  );

  saveNotifications();
}

export function markCaretakerNotificationAsUnread(id) {
  notifications = notifications.map((item) =>
    item.id === id ? { ...item, isRead: false } : item
  );

  saveNotifications();
}

export function markAllCaretakerNotificationsAsRead() {
  notifications = notifications.map((item) => ({
    ...item,
    isRead: true,
  }));

  saveNotifications();
}

export function deleteCaretakerNotification(id) {
  notifications = notifications.filter((item) => item.id !== id);
  saveNotifications();
}

export function clearAllCaretakerNotifications() {
  notifications = [];
  saveNotifications();
}

export function clearReadCaretakerNotifications() {
  notifications = notifications.filter((item) => !item.isRead);
  saveNotifications();
}

export function getCaretakerUnreadCount() {
  return notifications.filter((item) => !item.isRead).length;
}
