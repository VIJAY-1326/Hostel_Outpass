
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "hostel_admin_notifications";

const listeners = new Set();

const getStoredNotifications = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading Hostel Admin notifications:", error);
    return [];
  }
};

let notifications = getStoredNotifications();

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

const saveNotifications = (updatedNotifications) => {
  notifications = updatedNotifications;

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(notifications)
    );
  } catch (error) {
    console.error("Error saving Hostel Admin notifications:", error);
  }

  notifyListeners();
};

// Subscribe to notification changes
const subscribe = (listener) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

// Get current notifications
const getSnapshot = () => notifications;

// Listen for changes from other browser tabs
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      notifications = getStoredNotifications();
      notifyListeners();
    }
  });
}

// React hook
export const useHostelAdminNotifications = () => {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => []
  );
};

// Add a new notification
export const addHostelAdminNotification = ({
  title,
  message,
  type = "info",
  category = "general",
  link = null,
  metadata = {},
}) => {
  const notification = {
    id: `HAN-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    message,
    type,
    category,
    link,
    metadata,
    isRead: false,
    createdAt: new Date().toISOString(),
  };

  saveNotifications([
    notification,
    ...notifications,
  ]);

  return notification;
};

// Mark one notification as read
export const markHostelAdminNotificationAsRead = (id) => {
  const updated = notifications.map((notification) =>
    notification.id === id
      ? { ...notification, isRead: true }
      : notification
  );

  saveNotifications(updated);
};

// Mark one notification as unread
export const markHostelAdminNotificationAsUnread = (id) => {
  const updated = notifications.map((notification) =>
    notification.id === id
      ? { ...notification, isRead: false }
      : notification
  );

  saveNotifications(updated);
};

// Mark all notifications as read
export const markAllHostelAdminNotificationsAsRead = () => {
  const updated = notifications.map((notification) => ({
    ...notification,
    isRead: true,
  }));

  saveNotifications(updated);
};

// Delete one notification
export const deleteHostelAdminNotification = (id) => {
  const updated = notifications.filter(
    (notification) => notification.id !== id
  );

  saveNotifications(updated);
};

// Clear all notifications
export const clearAllHostelAdminNotifications = () => {
  saveNotifications([]);
};

// Get unread count
export const getHostelAdminUnreadCount = () => {
  return notifications.filter(
    (notification) => !notification.isRead
  ).length;
};

// Delete read notifications
export const clearReadHostelAdminNotifications = () => {
  const updated = notifications.filter(
    (notification) => !notification.isRead
  );

  saveNotifications(updated);
};

// Filter notifications
export const getHostelAdminNotificationsByCategory = (category) => {
  if (!category || category === "all") {
    return notifications;
  }

  return notifications.filter(
    (notification) => notification.category === category
  );
};

// Get latest notifications
export const getLatestHostelAdminNotifications = (limit = 5) => {
  return notifications.slice(0, limit);
};
