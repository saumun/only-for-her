// src/services/pushService.ts
import { supabase, isSupabaseEnabled } from "../lib/supabase";

const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined;

/**
 * Convert base64url VAPID public key → Uint8Array backed by a pure ArrayBuffer.
 * This avoids TS 5.7+ "Uint8Array<ArrayBufferLike>" mismatch with BufferSource.
 */
function urlBase64ToArrayBuffer(base64String: string): ArrayBuffer {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const buffer = new ArrayBuffer(raw.length);
  const view = new Uint8Array(buffer);
  for (let i = 0; i < raw.length; i++) {
    view[i] = raw.charCodeAt(i);
  }
  return buffer;
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!("serviceWorker" in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
    return reg;
  } catch (err) {
    console.error("SW registration failed:", err);
    return null;
  }
}

export async function subscribeToPush(): Promise<boolean> {
  if (!VAPID_PUBLIC_KEY) {
    console.warn("VITE_VAPID_PUBLIC_KEY not set");
    return false;
  }
  if (!("PushManager" in window)) {
    console.warn("PushManager not supported");
    return false;
  }

  const reg = await registerServiceWorker();
  if (!reg) return false;

  try {
    const existing = await reg.pushManager.getSubscription();
    if (existing) {
      await saveSubscription(existing);
      return true;
    }

    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToArrayBuffer(VAPID_PUBLIC_KEY),
    });
    await saveSubscription(sub);
    return true;
  } catch (err) {
    console.error("Push subscribe failed:", err);
    return false;
  }
}

async function saveSubscription(sub: PushSubscription): Promise<void> {
  const json = sub.toJSON();
  const endpoint = json.endpoint;
  const keys = json.keys;
  if (!endpoint || !keys?.p256dh || !keys?.auth) return;

  if (isSupabaseEnabled && supabase) {
    try {
      const { data: existing } = await supabase
        .from("push_subscriptions")
        .select("id")
        .eq("endpoint", endpoint)
        .maybeSingle();

      if (existing) {
        await supabase
          .from("push_subscriptions")
          .update({ p256dh: keys.p256dh, auth: keys.auth })
          .eq("id", existing.id);
      } else {
        await supabase.from("push_subscriptions").insert({
          endpoint,
          p256dh: keys.p256dh,
          auth: keys.auth,
        });
      }
    } catch (err) {
      console.warn("saveSubscription supabase error:", err);
    }
  }
}

export function isPushSupported(): boolean {
  return (
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    typeof Notification !== "undefined"
  );
}