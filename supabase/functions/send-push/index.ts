import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "jsr:@supabase/server@^1";
import webpush from "npm:web-push@3.6.7";

const VAPID_PUBLIC = Deno.env.get("VAPID_PUBLIC_KEY")!;
const VAPID_PRIVATE = Deno.env.get("VAPID_PRIVATE_KEY")!;
const VAPID_SUBJECT = Deno.env.get("VAPID_SUBJECT") || "mailto:admin@example.com";

webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC, VAPID_PRIVATE);

export default {
  fetch: withSupabase({ auth: "secret" }, async (req, ctx) => {
    let payload: { record?: { title?: string; body?: string; type?: string } };
    try {
      payload = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const title = payload.record?.title || "Tanbin's Little World";
    const body = payload.record?.body || "Something new is waiting ♡";
    const type = payload.record?.type || "mochi_post";

    const { data: subs, error } = await ctx.supabaseAdmin
      .from("push_subscriptions")
      .select("endpoint, p256dh, auth");

    if (error) {
      console.error("Fetch subs error:", error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    if (!subs || subs.length === 0) {
      return Response.json({ sent: 0, message: "No subscriptions" });
    }

    let sent = 0;
    let failed = 0;

    for (const sub of subs) {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          JSON.stringify({ title, body, tag: `tanbin-${type}-${Date.now()}`, url: "/" })
        );
        sent++;
      } catch (err) {
        console.error("Push send error:", err);
        failed++;
        if (err && typeof err === "object" && "statusCode" in err) {
          if ((err as { statusCode: number }).statusCode === 410) {
            await ctx.supabaseAdmin
              .from("push_subscriptions")
              .delete()
              .eq("endpoint", sub.endpoint);
          }
        }
      }
    }

    return Response.json({ sent, failed, total: subs.length });
  }),
};
