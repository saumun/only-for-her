// src/components/Navigation/NotificationBell.tsx
import { memo, useEffect, useState, useCallback } from "react";
import {
  fetchNotifications,
  markAllSeen,
  subscribeToNotifications,
  startNotificationPolling,
  requestNotificationPermission,
  type AppNotification,
} from "../../services/notificationService";
import { isSupabaseEnabled } from "../../lib/supabase";

const ICONS: Record<AppNotification["type"], string> = {
  mochi_post: "🐱",
  qna_answer: "💬",
  quiz_result: "🧠",
  comment: "💌",
};

interface NotificationBellProps {
  enabled?: boolean;
}

export const NotificationBell = memo(function NotificationBell({
  enabled = true,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<AppNotification[]>([]);
  const [permissionAsked, setPermissionAsked] = useState(false);

  const load = useCallback(async () => {
    const all = await fetchNotifications();
    setItems(all);
  }, []);

  // Load + subscribe to realtime (or fallback polling)
  useEffect(() => {
    if (!enabled) return;

    load();

    if (isSupabaseEnabled) {
      // Realtime subscription
      const unsubscribe = subscribeToNotifications((newItem) => {
        setItems((prev) => {
          // avoid duplicates
          if (prev.some((p) => p.id === newItem.id)) return prev;
          return [newItem, ...prev];
        });
      });
      return unsubscribe;
    }

    // Fallback polling
    const stop = startNotificationPolling(() => {
      load();
    }, 15000);
    return stop;
  }, [enabled, load]);

  // Ask permission once on first mount (user must have interacted somewhere)
  useEffect(() => {
    if (!enabled || permissionAsked) return;
    if (typeof Notification === "undefined") return;

    if (Notification.permission === "default") {
      // We don't call requestPermission here — must be from click
      // But we set a flag so next click triggers it
      setPermissionAsked(true);
    }
  }, [enabled, permissionAsked]);

  const unreadCount = items.filter((n) => !n.seen).length;

  const handleOpen = async () => {
    // Ask permission directly from click (user gesture)
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      try {
        const res = await Notification.requestPermission();
        console.log("[Notifications] Permission:", res);
        if (res === "granted") {
          // Test notification
          new Notification("Tanbin's Little World", {
            body: "Notifications are on ♡",
            icon: "/favicon.svg",
          });
        }
      } catch (err) {
        console.error("Permission request failed:", err);
      }
    }

    setOpen((v) => !v);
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
          <span className="notif-badge">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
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