// src/components/Navigation/NotificationBell.tsx
import { memo, useEffect, useState, useCallback } from "react";
import {
  fetchNotifications,
  markAllSeen,
  startNotificationPolling,
  requestNotificationPermission,
  type AppNotification,
} from "../../services/notificationService";

const ICONS: Record<AppNotification["type"], string> = {
  mochi_post: "🐱",
  qna_answer: "💬",
  quiz_result: "🧠",
  comment: "💌",
};

interface NotificationBellProps {
  enabled?: boolean; // hide on welcome page
}

export const NotificationBell = memo(function NotificationBell({
  enabled = true,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<AppNotification[]>([]);

  const load = useCallback(async () => {
    const all = await fetchNotifications();
    setItems(all);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    load();

    // Poll every 15s for new notifications
    const stop = startNotificationPolling(() => {
      load();
    }, 15000);
    return stop;
  }, [enabled, load]);

  const unreadCount = items.filter((n) => !n.seen).length;

  const handleOpen = async () => {
    setOpen((v) => !v);
    if (!open && unreadCount > 0) {
      // Ask for browser permission on first open
      await requestNotificationPermission();
    }
  };

  const handleMarkAllSeen = () => {
    markAllSeen();
    setItems((all) => all.map((n) => ({ ...n, seen: true })));
  };

  if (!enabled) return null;

  return (
    <>
      <button
        type="button"
        className="notif-bell-btn"
        onClick={handleOpen}
        aria-label="Notifications"
      >
        🔔
        {unreadCount > 0 && (
          <span className="notif-badge">{unreadCount > 9 ? "9+" : unreadCount}</span>
        )}
      </button>

      {open && (
        <div className="notif-overlay" onClick={() => setOpen(false)}>
          <div className="notif-panel" onClick={(e) => e.stopPropagation()}>
            <div className="notif-header">
              <p className="notif-title">Notifications</p>
              {unreadCount > 0 && (
                <button
                  type="button"
                  className="notif-mark-seen"
                  onClick={handleMarkAllSeen}
                >
                  Mark all seen
                </button>
              )}
            </div>

            <div className="notif-list">
              {items.length === 0 && (
                <p className="notif-empty">Nothing yet — all quiet ♡</p>
              )}
              {items.map((n) => (
                <div
                  key={n.id}
                  className={`notif-item ${n.seen ? "" : "is-unread"}`}
                >
                  <span className="notif-item-icon">{ICONS[n.type]}</span>
                  <div className="notif-item-content">
                    <p className="notif-item-title">{n.title}</p>
                    <p className="notif-item-body">{n.body}</p>
                    <p className="notif-item-time">
                      {new Date(n.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
});