// src/services/bookService.ts
import { supabase, isSupabaseEnabled } from "../lib/supabase";
import { journeyConfig } from "../config/journey.config";

export interface BookPage {
  id: string;
  chapter_id: string;
  chapter_number: string;
  chapter_title: string;
  title: string;
  ornament?: string;
  lines: string[];
  signature?: string;
  page_order: number;
  created_at?: string;
}

const LS_BOOK = "tanbin_book_pages_v1";

function lsRead(): BookPage[] {
  try {
    return JSON.parse(localStorage.getItem(LS_BOOK) ?? "[]");
  } catch {
    return [];
  }
}

function lsWrite(data: BookPage[]): void {
  try {
    localStorage.setItem(LS_BOOK, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}

function newId(): string {
  return "bp-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Flatten journeyConfig.chapters into BookPage[] */
function defaultPages(): BookPage[] {
  const out: BookPage[] = [];
  let order = 0;
  for (const ch of journeyConfig.chapters) {
    for (const p of ch.pages) {
      out.push({
        id: p.id,
        chapter_id: ch.id,
        chapter_number: ch.number,
        chapter_title: ch.title,
        title: p.title,
        ornament: p.ornament,
        lines: [...p.lines],
        signature: p.signature,
        page_order: order++,
      });
    }
  }
  return out;
}

async function trySupabase(): Promise<BookPage[] | null> {
  if (!isSupabaseEnabled || !supabase) return null;

  const { data, error } = await supabase
    .from("tanbin_book_pages")
    .select("*")
    .order("page_order", { ascending: true });

  if (error) {
    console.error("fetchBookPages error:", error);
    return null;
  }

  if (data && data.length > 0) {
    return data as BookPage[];
  }

  // Empty table — seed from default config
  const seed = defaultPages().map((p) => ({
    chapter_id: p.chapter_id,
    chapter_number: p.chapter_number,
    chapter_title: p.chapter_title,
    title: p.title,
    ornament: p.ornament ?? "",
    lines: p.lines,
    signature: p.signature ?? "",
    page_order: p.page_order,
  }));

  const { data: inserted, error: insErr } = await supabase
    .from("tanbin_book_pages")
    .insert(seed)
    .select();

  if (insErr) {
    console.error("seed book pages error:", insErr);
    return null;
  }

  return ((inserted ?? []) as BookPage[]).sort(
    (a, b) => a.page_order - b.page_order
  );
}

export async function fetchBookPages(): Promise<BookPage[]> {
  const sup = await trySupabase();
  if (sup) return sup;

  const local = lsRead();
  if (local.length === 0) {
    const seed = defaultPages();
    lsWrite(seed);
    return seed;
  }
  return local.sort((a, b) => a.page_order - b.page_order);
}

export async function addBookPage(
  page: Omit<BookPage, "id" | "created_at">
): Promise<BookPage> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_book_pages")
      .insert(page)
      .select()
      .single();
    if (error) {
      console.error("addBookPage error:", error);
      throw error;
    }
    return data as BookPage;
  }

  const all = lsRead();
  const item: BookPage = { ...page, id: newId() };
  all.push(item);
  lsWrite(all.sort((a, b) => a.page_order - b.page_order));
  return item;
}

export async function updateBookPage(
  id: string,
  patch: Partial<BookPage>
): Promise<BookPage> {
  if (isSupabaseEnabled && supabase) {
    const { data, error } = await supabase
      .from("tanbin_book_pages")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data as BookPage;
  }

  const all = lsRead();
  const idx = all.findIndex((p) => p.id === id);
  if (idx < 0) throw new Error("Page not found");
  all[idx] = { ...all[idx], ...patch };
  lsWrite(all);
  return all[idx];
}

export async function deleteBookPage(id: string): Promise<void> {
  if (isSupabaseEnabled && supabase) {
    const { error } = await supabase
      .from("tanbin_book_pages")
      .delete()
      .eq("id", id);
    if (error) throw error;
    return;
  }
  lsWrite(lsRead().filter((p) => p.id !== id));
}