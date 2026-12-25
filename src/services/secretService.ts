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

// src/services/secretService.ts

const DEFAULT_SECRETS: TasinSecret[] = [
  // ── ১. ভেতরের মানুষ (mature + foolish merge)
  {
    id: "11111111-1111-4111-8111-111111111111",
    message: "Tasin looks complicated — sometimes mature and sharp, sometimes adorably foolish. Both are true.",
    keywords: ["complicated", "mature", "foolish", "personality", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ২. Respect + boundaries
  {
    id: "22222222-2222-4222-8222-222222222222",
    message: "He respects everyone. But he never lets respect turn into losing his own.",
    keywords: ["respect", "boundary", "self", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৩. Trust — Tanbin focus 💛
  {
    id: "33333333-3333-4333-8333-333333333333",
    message: "He has many friends… but trust doesn't come easily. Tanbin might be the only one he truly trusts.",
    keywords: ["trust", "tanbin", "close", "friends", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৪. Intelligence + mask merge
  {
    id: "44444444-4444-4444-8444-444444444444",
    message: "High IQ, always reading, always learning. But he hides more than he reveals — even from people close to him.",
    keywords: ["intelligent", "books", "mask", "hidden", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৫. Quick decisions + impulsive
  {
    id: "55555555-5555-4555-8555-555555555555",
    message: "He decides too fast, trusts his gut a little too much, and ends up in trouble. Sometimes he can't even explain his own choices.",
    keywords: ["decisions", "impulsive", "foolish", "trouble", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৬. Anger + Tanbin's calm effect 💛
  {
    id: "66666666-6666-4666-8666-666666666666",
    message: "He gets angry easily — over tiny things. But with Tanbin, he tries so hard to stay calm. She brings out his patient side.",
    keywords: ["anger", "patience", "tanbin", "calm", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৭. Academic + personal struggles
  {
    id: "77777777-7777-4777-8777-777777777777",
    message: "Academic pressure, personal problems, financial uncertainty — he's handled almost all of it alone. And rebuilt himself every single time.",
    keywords: ["struggle", "alone", "rebuild", "strong", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৮. Money + business + crypto
  {
    id: "88888888-8888-4888-8888-888888888888",
    message: "He rarely talks about how he earns. But his mind is always on new ideas — business, tech, crypto, the next opportunity.",
    keywords: ["money", "business", "crypto", "income", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ৯. Music + imagination
  {
    id: "99999999-9999-4999-8999-999999999999",
    message: "Headphones on, world off. Sometimes his imagination feels more alive than reality.",
    keywords: ["music", "imagination", "dream", "escape", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ১০. Apple + curiosity + mysteries
  {
    id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    message: "Apple, iPhones, secret theories, hidden structures — he's fascinated by the mysterious. He can't stay bored with one thing for long.",
    keywords: ["apple", "iphone", "mystery", "curiosity", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ১১. LOVE LIFE — সবচেয়ে বড় ফোকাস 💛
  {
    id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    message: "His love life? Complicated. He loves one girl more than he can ever explain — and he never truly moved on. Some part of him still hopes.",
    keywords: ["love", "girl", "heart", "complicated", "move on", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ১২. The secret hope — hint about Tanbin 💛
  {
    id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    message: "The girl he loves? She might be someone quite familiar to anyone visiting this little world…",
    keywords: ["love", "secret", "hope", "familiar", "tanbin", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ১৩. Loyalty to Tanbin 💛
  {
    id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
    message: "He trusts Tanbin more than anyone. For her, he'd go to extraordinary lengths. She's one of the very few who earned his genuine trust.",
    keywords: ["loyalty", "tanbin", "trust", "care", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ১৪. Patriotism + bigger vision
  {
    id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
    message: "He has mixed feelings about Bangladesh — frustrated by some things, yet dreaming of helping its people one day. A bigger vision lives in his mind.",
    keywords: ["bangladesh", "dream", "help", "future", "tasin"],
    created_at: new Date().toISOString(),
  },
  // ── ১৫. The biggest contradiction — final line
  {
    id: "ffffffff-ffff-4fff-8fff-ffffffffffff",
    message: "Ambitious, yet unfocused. Intelligent, yet impulsive. He understands big things and stumbles on small ones. He's still figuring himself out.",
    keywords: ["contradiction", "dream", "ambition", "figure out", "tasin"],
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