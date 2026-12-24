// src/services/qnaService.ts
import { supabase, isSupabaseEnabled } from "../lib/supabase";

export interface QnaQuestion {
  id: string;
  question: string;
  asked_by: "tasin" | "tanbin";
  created_at: string;
}

export interface QnaAnswer {
  id: string;
  question_id: string;
  answer: string;
  created_at: string;
}

const LS_QUESTIONS = "qna_questions_v1";
const LS_ANSWERS = "qna_answers_v1";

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

const DEFAULT_QUESTIONS: QnaQuestion[] = [
  {
    id: "q-seed-1",
    question: "What's the first thing you noticed about me?",
    asked_by: "tasin",
    created_at: new Date().toISOString(),
  },
  {
    id: "q-seed-2",
    question: "If you could describe me in three words, what would they be?",
    asked_by: "tasin",
    created_at: new Date().toISOString(),
  },
  {
    id: "q-seed-3",
    question: "What's a small thing I do that makes you smile?",
    asked_by: "tasin",
    created_at: new Date().toISOString(),
  },
  {
    id: "q-seed-4",
    question: "Is there something you've always wanted to ask me but didn't?",
    asked_by: "tasin",
    created_at: new Date().toISOString(),
  },
];

async function trySupabaseQuestions(): Promise<QnaQuestion[] | null> {
  if (!isSupabaseEnabled || !supabase) return null;
  const { data, error } = await supabase
    .from("tanbin_qna_questions")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) {
    console.error("Supabase fetch questions error:", error);
    return null;
  }
  if (data && data.length > 0) return data as QnaQuestion[];

  // Seed
  const rows = DEFAULT_QUESTIONS.map((q) => ({
    question: q.question,
    asked_by: q.asked_by,
  }));
  const { data: inserted, error: insErr } = await supabase
    .from("tanbin_qna_questions")
    .insert(rows)
    .select();
  if (insErr) {
    console.error("Supabase seed questions error:", insErr);
    return null;
  }
  return (inserted ?? []) as QnaQuestion[];
}

export async function fetchQuestions(): Promise<QnaQuestion[]> {
  const sup = await trySupabaseQuestions();
  if (sup) return sup;

  const local = lsRead<QnaQuestion>(LS_QUESTIONS);
  if (local.length === 0) {
    lsWrite(LS_QUESTIONS, DEFAULT_QUESTIONS);
    return DEFAULT_QUESTIONS;
  }
  return local;
}

export async function addQuestion(
  question: string,
  askedBy: "tasin" | "tanbin" = "tanbin"
): Promise<QnaQuestion> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_qna_questions")
      .insert({ question, asked_by: askedBy })
      .select()
      .single();
    if (error) throw error;
    return data as QnaQuestion;
  }
  const item: QnaQuestion = {
    id: newId(),
    question,
    asked_by: askedBy,
    created_at: new Date().toISOString(),
  };
  const all = lsRead<QnaQuestion>(LS_QUESTIONS);
  all.push(item);
  lsWrite(LS_QUESTIONS, all);
  return item;
}

export async function updateQuestion(
  id: string,
  question: string
): Promise<QnaQuestion> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_qna_questions")
      .update({ question })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data as QnaQuestion;
  }
  const all = lsRead<QnaQuestion>(LS_QUESTIONS);
  const idx = all.findIndex((q) => q.id === id);
  if (idx >= 0) {
    all[idx] = { ...all[idx], question };
    lsWrite(LS_QUESTIONS, all);
    return all[idx];
  }
  throw new Error("Question not found");
}

export async function deleteQuestion(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase
      .from("tanbin_qna_questions")
      .delete()
      .eq("id", id);
    if (error) throw error;
    return;
  }
  const all = lsRead<QnaQuestion>(LS_QUESTIONS).filter((q) => q.id !== id);
  lsWrite(LS_QUESTIONS, all);
}

export async function fetchAnswers(questionId?: string): Promise<QnaAnswer[]> {
  if (isSupabaseEnabled && supabase) {
    let q = supabase
      .from("tanbin_qna_answers")
      .select("*")
      .order("created_at", { ascending: true });
    if (questionId) q = q.eq("question_id", questionId);
    const { data, error } = await q;
    if (error) {
      console.error("fetchAnswers error:", error);
      return lsRead<QnaAnswer>(LS_ANSWERS);
    }
    return (data ?? []) as QnaAnswer[];
  }
  const all = lsRead<QnaAnswer>(LS_ANSWERS);
  return questionId ? all.filter((a) => a.question_id === questionId) : all;
}

export async function addAnswer(
  questionId: string,
  answer: string
): Promise<QnaAnswer> {
  if (isSupabaseEnabled && supabase) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(questionId)) {
      const { data, error } = await supabase
        .from("tanbin_qna_answers")
        .insert({ question_id: questionId, answer })
        .select()
        .single();
      if (error) {
        console.error("addAnswer error:", error);
      } else {
        return data as QnaAnswer;
      }
    }
  }
  const item: QnaAnswer = {
    id: newId(),
    question_id: questionId,
    answer,
    created_at: new Date().toISOString(),
  };
  const all = lsRead<QnaAnswer>(LS_ANSWERS);
  all.push(item);
  lsWrite(LS_ANSWERS, all);
  return item;
}