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

const LS_NOTIF = "tanbin_notifications_v2";
const LS_LAST_SEEN = "tanbin_notif_last_seen_v2";

function lsRead(): AppNotification[] {
  try {
    return JSON.parse(localStorage.getItem(LS_NOTIF) ?? "[]");
  } catch {
    return [];
  }
}

function lsWrite(data: AppNotification[]): void {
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

export function markAllSeen(): void {
  try {
    localStorage.setItem(LS_LAST_SEEN, new Date().toISOString());
    const all = lsRead().map((n) => ({ ...n, seen: true }));
    lsWrite(all);
  } catch {
    /* ignore */
  }
}

/** Push notification — save locally + Supabase + browser notification */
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

  // Save locally (fallback)
  const all = lsRead();
  all.unshift(item);
  lsWrite(all);

  // Save in Supabase (for cross-device + realtime)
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

  // Browser notification (if granted)
  fireBrowserNotification(item);
}

/** Browser Notification API */
export function fireBrowserNotification(n: { title: string; body: string }): void {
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

/** Request permission — MUST be called from a user gesture (click) */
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

/** Fetch notifications — Supabase first, fallback local */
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

/** Realtime subscription — Supabase postgres_changes INSERT */
export function subscribeToNotifications(
  onNew: (item: AppNotification) => void
): () => void {
  if (!isSupabaseEnabled || !supabase) {
    return () => {};
  }

  const channel = supabase
    .channel("tanbin-notifications-" + Date.now())
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "tanbin_notifications",
      },
      (payload) => {
        const row = payload.new as {
          id: string;
          type: AppNotification["type"];
          title: string;
          body: string;
          created_at: string;
        };
        const item: AppNotification = {
          id: row.id,
          type: row.type,
          title: row.title,
          body: row.body,
          seen: false,
          created_at: row.created_at,
        };
        // Also fire browser notification
        fireBrowserNotification(item);
        onNew(item);
      }
    )
    .subscribe((status, err) => {
      console.log("[Notifications] Realtime channel:", status, err);
    });

   return () => {
    if (supabase) supabase.removeChannel(channel);
  };
}

/** Keep old polling for fallback when Supabase not enabled */
export function startNotificationPolling(
  onNew: (items: AppNotification[]) => void,
  intervalMs = 15000
): () => void {
  let stopped = false;
  const knownIds = new Set<string>();

  fetchNotifications().then((all) => {
    all.forEach((n) => knownIds.add(n.id));
  });

  const tick = async () => {
    if (stopped) return;
    const all = await fetchNotifications();
    const fresh = all.filter((n) => !n.seen && !knownIds.has(n.id));
    if (fresh.length > 0) {
      fresh.forEach((n) => knownIds.add(n.id));
      onNew(fresh);
    }
  };

  const id = window.setInterval(tick, intervalMs);
  return () => {
    stopped = true;
    window.clearInterval(id);
  };
}