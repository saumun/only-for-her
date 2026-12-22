// src/services/secretService.ts
import { supabase, isSupabaseEnabled } from "../lib/supabase";

export interface TasinSecret {
  id: string;
  message: string;
  keywords: string[];
  created_at: string;
}

export interface TanbinReaction {
  id: string;
  secret_id: string;
  reaction: string;
  created_at: string;
}

export interface TanbinComment {
  id: string;
  comment: string;
  created_at: string;
}

export interface TanbinQuizResult {
  id: string;
  result_trait: string;
  answers: { questionId: string; optionId: string; label: string }[];
  created_at: string;
}

const LS_SECRETS = "tasin_secrets_v3";
const LS_REACTIONS = "tanbin_reactions_v3";
const LS_COMMENTS = "tanbin_comments_v3";
const LS_QUIZ = "tanbin_quiz_results_v3";

function lsRead<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch {
    return [];
  }
}
function lsWrite<T>(key: string, data: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}
function newId() {
  return "id-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Seed secrets — using proper UUID format so they work with Supabase
const DEFAULT_SECRETS: TasinSecret[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    message: "I honestly think about how your day went way more often than you know, Tanbin.",
    keywords: ["care", "day", "thought", "thinking", "about"],
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    message: "Your laugh is the kind of sound I'd walk across the whole city to hear again.",
    keywords: ["laugh", "smile", "city", "sound", "happy"],
    created_at: new Date().toISOString(),
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    message: "Sometimes I open our old chats just to make myself smile. Don't tell anyone. 🐾",
    keywords: ["chat", "old", "smile", "secret", "text"],
    created_at: new Date().toISOString(),
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    message: "I hope 2027 gives you every little thing you've been quietly wishing for.",
    keywords: ["2027", "wish", "hope", "future", "dream"],
    created_at: new Date().toISOString(),
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    message: "You don't have to be perfect to be loved. You already are, exactly as you are.",
    keywords: ["love", "perfect", "enough", "beautiful", "you"],
    created_at: new Date().toISOString(),
  },
];

/** Try Supabase; auto-seed if empty; return null if error */
async function trySupabaseSecrets(): Promise<TasinSecret[] | null> {
  if (!isSupabaseEnabled || !supabase) return null;

  const { data, error } = await supabase
    .from("tasin_secrets")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Supabase select error (secrets):", error);
    return null;
  }

  if (data && data.length > 0) return data as TasinSecret[];

  // Empty — seed
  const insertRows = DEFAULT_SECRETS.map((s) => ({
    message: s.message,
    keywords: s.keywords,
  }));
  const { data: inserted, error: insErr } = await supabase
    .from("tasin_secrets")
    .insert(insertRows)
    .select();

  if (insErr) {
    console.error("Supabase seed error:", insErr);
    return null;
  }
  return (inserted ?? []) as TasinSecret[];
}

export async function fetchSecrets(): Promise<TasinSecret[]> {
  const sup = await trySupabaseSecrets();
  if (sup) return sup;

  const local = lsRead<TasinSecret>(LS_SECRETS);
  if (local.length === 0) {
    lsWrite(LS_SECRETS, DEFAULT_SECRETS);
    return DEFAULT_SECRETS;
  }
  return local;
}

export async function addSecret(
  message: string,
  keywords: string[]
): Promise<TasinSecret> {
  const cleanKeywords = keywords
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);

  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tasin_secrets")
      .insert({ message, keywords: cleanKeywords })
      .select()
      .single();
    if (error) {
      console.error("addSecret error:", error);
      throw error;
    }
    return data as TasinSecret;
  }

  const item: TasinSecret = {
    id: newId(),
    message,
    keywords: cleanKeywords,
    created_at: new Date().toISOString(),
  };
  const all = lsRead<TasinSecret>(LS_SECRETS);
  all.push(item);
  lsWrite(LS_SECRETS, all);
  return item;
}

export async function updateSecret(
  id: string,
  message: string,
  keywords: string[]
): Promise<TasinSecret> {
  const cleanKeywords = keywords
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);

  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tasin_secrets")
      .update({ message, keywords: cleanKeywords })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data as TasinSecret;
  }
  const all = lsRead<TasinSecret>(LS_SECRETS);
  const idx = all.findIndex((s) => s.id === id);
  if (idx >= 0) {
    all[idx] = { ...all[idx], message, keywords: cleanKeywords };
    lsWrite(LS_SECRETS, all);
    return all[idx];
  }
  throw new Error("Secret not found");
}

export async function deleteSecret(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase.from("tasin_secrets").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  const all = lsRead<TasinSecret>(LS_SECRETS).filter((s) => s.id !== id);
  lsWrite(LS_SECRETS, all);
}

// ---------- Reactions ----------
export async function fetchReactions(secretId?: string): Promise<TanbinReaction[]> {
  if (isSupabaseEnabled && supabase) {
    let q = supabase
      .from("tanbin_reactions")
      .select("*")
      .order("created_at", { ascending: true });
    if (secretId) q = q.eq("secret_id", secretId);

    const { data, error } = await q;
    if (error) {
      console.error("fetchReactions error:", error);
      return lsRead<TanbinReaction>(LS_REACTIONS);
    }
    return (data ?? []) as TanbinReaction[];
  }
  const all = lsRead<TanbinReaction>(LS_REACTIONS);
  return secretId ? all.filter((r) => r.secret_id === secretId) : all;
}

export async function addReaction(
  secretId: string,
  reaction: string
): Promise<TanbinReaction> {
  if (isSupabaseEnabled && supabase) {
    // Validate UUID format before sending
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(secretId)) {
      const { data, error } = await supabase
        .from("tanbin_reactions")
        .insert({ secret_id: secretId, reaction })
        .select()
        .single();
      if (error) {
        console.error("addReaction error:", error);
      } else {
        return data as TanbinReaction;
      }
    }
  }
  // Fallback local
  const item: TanbinReaction = {
    id: newId(),
    secret_id: secretId,
    reaction,
    created_at: new Date().toISOString(),
  };
  const all = lsRead<TanbinReaction>(LS_REACTIONS);
  all.push(item);
  lsWrite(LS_REACTIONS, all);
  return item;
}

// ---------- Comments ----------
export async function fetchComments(): Promise<TanbinComment[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_comments")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      console.error("fetchComments error:", error);
      return lsRead<TanbinComment>(LS_COMMENTS);
    }
    return (data ?? []) as TanbinComment[];
  }
  return lsRead<TanbinComment>(LS_COMMENTS);
}

export async function addComment(comment: string): Promise<TanbinComment> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_comments")
      .insert({ comment })
      .select()
      .single();
    if (error) {
      console.error("addComment error:", error);
      throw error;
    }
    return data as TanbinComment;
  }
  const item: TanbinComment = {
    id: newId(),
    comment,
    created_at: new Date().toISOString(),
  };
  const all = lsRead<TanbinComment>(LS_COMMENTS);
  all.push(item);
  lsWrite(LS_COMMENTS, all);
  return item;
}

// ---------- Quiz Results ----------
export async function fetchQuizResults(): Promise<TanbinQuizResult[]> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_quiz_results")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("fetchQuizResults error:", error);
      return lsRead<TanbinQuizResult>(LS_QUIZ);
    }
    return (data ?? []) as TanbinQuizResult[];
  }
  return lsRead<TanbinQuizResult>(LS_QUIZ);
}

export async function saveQuizResult(
  resultTrait: string,
  answers: { questionId: string; optionId: string; label: string }[]
): Promise<TanbinQuizResult> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_quiz_results")
      .insert({ result_trait: resultTrait, answers })
      .select()
      .single();
    if (error) {
      console.error("saveQuizResult error:", error);
    } else {
      return data as TanbinQuizResult;
    }
  }
  // Fallback local
  const item: TanbinQuizResult = {
    id: newId(),
    result_trait: resultTrait,
    answers,
    created_at: new Date().toISOString(),
  };
  const all = lsRead<TanbinQuizResult>(LS_QUIZ);
  all.unshift(item);
  lsWrite(LS_QUIZ, all);
  return item;
}

// ---------- Diagnostics ----------
export async function testSupabaseConnection(): Promise<{
  enabled: boolean;
  reachable: boolean;
  error?: string;
}> {
  if (!isSupabaseEnabled || !supabase) {
    return { enabled: false, reachable: false, error: "Supabase env vars not set" };
  }
  const { error } = await supabase
    .from("tasin_secrets")
    .select("id", { count: "exact", head: true });
  if (error) {
    return { enabled: true, reachable: false, error: error.message };
  }
  return { enabled: true, reachable: true };
}