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
// src/services/secretService.ts

const DEFAULT_SECRETS: TasinSecret[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    message: "Tasin looks egoistic and proud at first... but meow, he's secretly a soft-hearted boy.",
    keywords: ["ego", "soft", "heart", "proud", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    message: "He respects everyone. But he has boundaries — and that's a good thing.",
    keywords: ["respect", "boundary", "nature", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    message: "He has many friends, but sometimes he just wants silence, isolation, and his own little world.",
    keywords: ["introvert", "silence", "alone", "world", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    message: "Trust doesn't come easily to him. Tanbin, you might be the only person he truly calls close.",
    keywords: ["trust", "close", "friends", "tanbin", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    message: "He wears a mask sometimes. Hides his real thoughts behind an ordinary smile.",
    keywords: ["mask", "hidden", "emotion", "secret", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "66666666-6666-4666-8666-666666666666",
    message: "High IQ, always learning. Books, skills, self-improvement — that's his thing.",
    keywords: ["intelligent", "books", "skills", "learn", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "77777777-7777-4777-8777-777777777777",
    message: "He's smart, but sometimes he makes the silliest decisions. Overthinks small things. Meow.",
    keywords: ["foolish", "silly", "overthink", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "88888888-8888-4888-8888-888888888888",
    message: "His love life is complicated. He loves one girl more than anything and never truly moved on.",
    keywords: ["love", "girl", "heart", "complicated", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "99999999-9999-4999-8999-999999999999",
    message: "Academic pressure, personal problems, disappointments — he handled most of them alone.",
    keywords: ["resilience", "pressure", "alone", "strong", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    message: "He isn't the same person he used to be. Personality, mindset, skills — everything improved.",
    keywords: ["evolving", "improve", "growth", "change", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    message: "He doesn't want ordinary achievements. He wants to build something meaningful.",
    keywords: ["ambitious", "dream", "build", "meaningful", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    message: "He thinks about the people of Bangladesh. Wants to help the poor, support the underprivileged.",
    keywords: ["humanity", "help", "bangladesh", "kind", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    message: "Natural problem solver. Figures things out himself instead of waiting for help.",
    keywords: ["problem", "solver", "explore", "independent", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    message: "He doesn't express feelings openly, but he remembers little things. Carries emotions nobody knows.",
    keywords: ["emotion", "feelings", "remember", "quiet", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "ffffffff-ffff-4fff-8fff-ffffffffffff",
    message: "He handles things alone, but that doesn't mean he never needs someone to understand him.",
    keywords: ["independent", "need", "understand", "vulnerable", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "10101010-1010-4010-8010-101010101010",
    message: "Dreamer with practical skills. Wants to create, build, contribute — not just earn money.",
    keywords: ["dreamer", "practical", "contribute", "build", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "20202020-2020-4020-8020-202020202020",
    message: "He's still a work in progress. Flaws, unfinished dreams, but he never stopped improving.",
    keywords: ["progress", "flaws", "improve", "dream", "tasin"],
    created_at: new Date().toISOString(),
  },
  {
    id: "30303030-3030-4030-8030-303030303030",
    message: "He looks like he has everything under control... while carrying a whole world of thoughts nobody sees.",
    keywords: ["control", "thoughts", "hidden", "world", "tasin"],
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