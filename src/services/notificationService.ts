// src/services/notificationService.ts
import { supabase, isSupabaseEnabled } from "../lib/supabase";

export interface AppNotification {
  id: string;
  type: "mochi_post" | "qna_answer" | "quiz_result" | "comment";
  title: string;
  body: string;
  seen: boolean;
  created_at: string;
}

const LS_NOTIF = "tanbin_notifications_v1";
const LS_LAST_SEEN = "tanbin_notif_last_seen_v1";

function lsRead(): AppNotification[] {
  try {
    return JSON.parse(localStorage.getItem(LS_NOTIF) ?? "[]");
  } catch {
    return [];
  }
}
function lsWrite(data: AppNotification[]) {
  try {
    localStorage.setItem(LS_NOTIF, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}

function getLastSeen(): string {
  try {
    return localStorage.getItem(LS_LAST_SEEN) ?? "1970-01-01T00:00:00.000Z";
  } catch {
    return "1970-01-01T00:00:00.000Z";
  }
}

export function markAllSeen() {
  try {
    localStorage.setItem(LS_LAST_SEEN, new Date().toISOString());
    // Also mark local notifications as seen
    const all = lsRead().map((n) => ({ ...n, seen: true }));
    lsWrite(all);
  } catch {
    /* ignore */
  }
}

/** Push a notification (used by both user side & admin side) */
export async function pushNotification(
  type: AppNotification["type"],
  title: string,
  body: string
): Promise<void> {
  const item: AppNotification = {
    id: "nt-" + Math.random().toString(36).slice(2) + Date.now().toString(36),
    type,
    title,
    body,
    seen: false,
    created_at: new Date().toISOString(),
  };

  // 1. Save locally (so admin sees it on this device)
  const all = lsRead();
  all.unshift(item);
  lsWrite(all);

  // 2. Try to save in Supabase for cross-device
  if (isSupabaseEnabled && supabase) {
    try {
      await supabase.from("tanbin_notifications").insert({
        type: item.type,
        title: item.title,
        body: item.body,
      });
    } catch (err) {
      console.warn("Notification supabase insert skipped:", err);
    }
  }

  // 3. Browser notification (if permission granted)
  fireBrowserNotification(item);
}

/** Browser Notification API */
export function fireBrowserNotification(n: {
  title: string;
  body: string;
}) {
  try {
    if (typeof Notification === "undefined") return;
    if (Notification.permission === "granted") {
      new Notification(n.title, {
        body: n.body,
        icon: "/favicon.svg",
        tag: "tanbin-little-world",
      });
    }
  } catch {
    /* ignore */
  }
}

/** Ask browser notification permission */
export async function requestNotificationPermission(): Promise<boolean> {
  if (typeof Notification === "undefined") return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  try {
    const res = await Notification.requestPermission();
    return res === "granted";
  } catch {
    return false;
  }
}

/** Fetch notifications — from Supabase (cross-device) + local fallback */
export async function fetchNotifications(): Promise<AppNotification[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (!error && data) {
      const lastSeen = getLastSeen();
      return (data as AppNotification[]).map((n) => ({
        ...n,
        seen: n.created_at <= lastSeen,
      }));
    }
  }
  return lsRead();
}

/** Poll every N seconds — for admin & user to detect new notifications */
export async function pollNewNotifications(
  onNew: (items: AppNotification[]) => void
): Promise<void> {
  const all = await fetchNotifications();
  const unseen = all.filter((n) => !n.seen);
  if (unseen.length > 0) onNew(unseen);
}

/** Auto-poll helper (returns cleanup function) */
export function startNotificationPolling(
  onNew: (items: AppNotification[]) => void,
  intervalMs = 15000
): () => void {
  let stopped = false;
  let knownIds = new Set<string>();

  const tick = async () => {
    if (stopped) return;
    const all = await fetchNotifications();
    const fresh = all.filter((n) => !n.seen && !knownIds.has(n.id));
    if (fresh.length > 0) {
      fresh.forEach((n) => knownIds.add(n.id));
      onNew(fresh);
    }
  };

  // initial load
  fetchNotifications().then((all) => {
    all.forEach((n) => knownIds.add(n.id));
  });

  const id = window.setInterval(tick, intervalMs);
  return () => {
    stopped = true;
    window.clearInterval(id);
  };
}