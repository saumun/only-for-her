// src/sections/Secret/SecretAdmin.tsx
import { useEffect, useState, useCallback } from "react";
import { journeyConfig } from "../../config/journey.config";
import {
  fetchSecrets,
  addSecret,
  updateSecret,
  deleteSecret,
  fetchComments,
  fetchReactions,
  fetchQuizResults,
  testSupabaseConnection,
  type TasinSecret,
  type TanbinComment,
  type TanbinReaction,
  type TanbinQuizResult,
} from "../../services/secretService";
import {
  fetchQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
  fetchAnswers,
  type QnaQuestion,
  type QnaAnswer,
} from "../../services/qnaService";

const ADMIN_PASSWORD =
  (import.meta.env.VITE_ADMIN_PASSWORD as string | undefined) ??
  "tanbin-admin-2027";

type AdminTab = "secrets" | "comments" | "reactions" | "quiz" | "qna";

export function SecretAdmin() {
  const cfg = journeyConfig.secret;
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [wrongPw, setWrongPw] = useState(false);
  const [tab, setTab] = useState<AdminTab>("secrets");

  const [secrets, setSecrets] = useState<TasinSecret[]>([]);
  const [comments, setComments] = useState<TanbinComment[]>([]);
  const [reactions, setReactions] = useState<TanbinReaction[]>([]);
  const [quizResults, setQuizResults] = useState<TanbinQuizResult[]>([]);
  const [questions, setQuestions] = useState<QnaQuestion[]>([]);
  const [answersMap, setAnswersMap] = useState<Record<string, QnaAnswer[]>>({});

  const [connStatus, setConnStatus] = useState<{
    enabled: boolean;
    reachable: boolean;
    error?: string;
  } | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMsg, setEditMsg] = useState("");
  const [editKw, setEditKw] = useState("");
  const [busy, setBusy] = useState(false);

  // QnA admin state
  const [qnaEditingId, setQnaEditingId] = useState<string | null>(null);
  const [qnaText, setQnaText] = useState("");
  const [qnaBusy, setQnaBusy] = useState(false);

  const loadAll = useCallback(async () => {
    const [s, c, r, q, qs, conn] = await Promise.all([
      fetchSecrets(),
      fetchComments(),
      fetchReactions(),
      fetchQuizResults(),
      fetchQuestions(),
      testSupabaseConnection(),
    ]);
    setSecrets(s);
    setComments(c);
    setReactions(r);
    setQuizResults(q);
    setQuestions(qs);
    setConnStatus(conn);

    const map: Record<string, QnaAnswer[]> = {};
    await Promise.all(
      qs.map(async (question) => {
        map[question.id] = await fetchAnswers(question.id);
      })
    );
    setAnswersMap(map);
  }, []);

  useEffect(() => {
    if (authed) loadAll();
  }, [authed, loadAll]);

  const handleLogin = () => {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      setWrongPw(false);
    } else {
      setWrongPw(true);
    }
  };

  const startEdit = (s: TasinSecret) => {
    setEditingId(s.id);
    setEditMsg(s.message);
    setEditKw(s.keywords.join(", "));
    setTab("secrets");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditMsg("");
    setEditKw("");
  };

  const saveEdit = async () => {
    if (!editingId || !editMsg.trim()) return;
    setBusy(true);
    try {
      const keywords = editKw.split(",").map((k) => k.trim()).filter(Boolean);
      const updated = await updateSecret(editingId, editMsg.trim(), keywords);
      setSecrets((all) => all.map((s) => (s.id === updated.id ? updated : s)));
      cancelEdit();
    } catch (err) {
      console.error(err);
      alert("Save failed — check console");
    } finally {
      setBusy(false);
    }
  };

  const handleAdd = async () => {
    if (!editMsg.trim()) return;
    setBusy(true);
    try {
      const keywords = editKw.split(",").map((k) => k.trim()).filter(Boolean);
      const item = await addSecret(editMsg.trim(), keywords);
      setSecrets((all) => [...all, item]);
      setEditMsg("");
      setEditKw("");
    } catch (err) {
      console.error(err);
      alert("Add failed — check console");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this secret?")) return;
    setBusy(true);
    try {
      await deleteSecret(id);
      setSecrets((all) => all.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  // ---------- QnA admin handlers ----------
  const startQnaEdit = (q: QnaQuestion) => {
    setQnaEditingId(q.id);
    setQnaText(q.question);
  };

  const cancelQnaEdit = () => {
    setQnaEditingId(null);
    setQnaText("");
  };

  const saveQnaEdit = async () => {
    if (!qnaEditingId || !qnaText.trim()) return;
    setQnaBusy(true);
    try {
      const updated = await updateQuestion(qnaEditingId, qnaText.trim());
      setQuestions((all) =>
        all.map((q) => (q.id === updated.id ? updated : q))
      );
      cancelQnaEdit();
    } catch (err) {
      console.error(err);
    } finally {
      setQnaBusy(false);
    }
  };

  const handleQnaAdd = async () => {
    if (!qnaText.trim()) return;
    setQnaBusy(true);
    try {
      const item = await addQuestion(qnaText.trim(), "tasin");
      setQuestions((all) => [...all, item]);
      setAnswersMap((m) => ({ ...m, [item.id]: [] }));
      setQnaText("");
    } catch (err) {
      console.error(err);
    } finally {
      setQnaBusy(false);
    }
  };

  const handleQnaDelete = async (id: string) => {
    if (!window.confirm("Delete this question and its answers?")) return;
    setQnaBusy(true);
    try {
      await deleteQuestion(id);
      setQuestions((all) => all.filter((q) => q.id !== id));
      setAnswersMap((m) => {
        const copy = { ...m };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      console.error(err);
    } finally {
      setQnaBusy(false);
    }
  };

  const getResultInfo = (trait: string) => {
    const t = trait as keyof typeof journeyConfig.personalityTest.results;
    return journeyConfig.personalityTest.results[t] ?? null;
  };

  if (!authed) {
    return (
      <div className="secret-panel">
        <h2 className="secret-panel-title">{cfg.adminHeading}</h2>
        <p className="secret-admin-prompt">{cfg.adminPasswordPrompt}</p>
        <input
          type="password"
          className="secret-search-input"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          placeholder="Password"
        />
        <button type="button" className="secret-send-btn" onClick={handleLogin}>
          Unlock
        </button>
        {wrongPw && <p className="secret-error">{cfg.adminWrongPassword}</p>}
      </div>
    );
  }

  return (
    <div className="secret-panel secret-admin-panel">
      <h2 className="secret-panel-title">{cfg.adminHeading}</h2>

      {connStatus && (
        <div
          className={`secret-conn ${
            connStatus.reachable ? "is-ok" : "is-local"
          }`}
        >
          {connStatus.reachable
            ? "✅ Connected to Supabase — data syncs across devices"
            : `⚠️ Local mode${connStatus.error ? `: ${connStatus.error}` : ""}`}
        </div>
      )}

      <div className="secret-admin-tabs">
        <button
          type="button"
          className={`secret-admin-tab ${tab === "secrets" ? "is-active" : ""}`}
          onClick={() => setTab("secrets")}
        >
          Secrets ({secrets.length})
        </button>
        <button
          type="button"
          className={`secret-admin-tab ${tab === "qna" ? "is-active" : ""}`}
          onClick={() => setTab("qna")}
        >
          QnA ({questions.length})
        </button>
        <button
          type="button"
          className={`secret-admin-tab ${tab === "comments" ? "is-active" : ""}`}
          onClick={() => setTab("comments")}
        >
          Comments ({comments.length})
        </button>
        <button
          type="button"
          className={`secret-admin-tab ${tab === "reactions" ? "is-active" : ""}`}
          onClick={() => setTab("reactions")}
        >
          Reactions ({reactions.length})
        </button>
        <button
          type="button"
          className={`secret-admin-tab ${tab === "quiz" ? "is-active" : ""}`}
          onClick={() => setTab("quiz")}
        >
          Quiz ({quizResults.length})
        </button>
      </div>

      {/* SECRETS */}
      {tab === "secrets" && (
        <>
          <div className="secret-admin-form">
            <label className="secret-admin-label">
              {cfg.adminMessageLabel}
              <textarea
                className="secret-comment-input"
                value={editMsg}
                onChange={(e) => setEditMsg(e.target.value)}
                rows={3}
                placeholder="Write a secret for Tanbin..."
              />
            </label>
            <label className="secret-admin-label">
              {cfg.adminKeywordsLabel}
              <input
                type="text"
                className="secret-search-input"
                value={editKw}
                onChange={(e) => setEditKw(e.target.value)}
                placeholder="smile, care, 2027"
              />
            </label>
            <div className="secret-admin-actions">
              {editingId ? (
                <>
                  <button
                    type="button"
                    className="secret-send-btn"
                    onClick={saveEdit}
                    disabled={busy}
                  >
                    {cfg.adminSave}
                  </button>
                  <button
                    type="button"
                    className="secret-cancel-btn"
                    onClick={cancelEdit}
                    disabled={busy}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="secret-send-btn"
                  onClick={handleAdd}
                  disabled={busy || !editMsg.trim()}
                >
                  {cfg.adminAddNew}
                </button>
              )}
            </div>
          </div>

          <div className="secret-admin-list">
            {secrets.map((s) => (
              <div key={s.id} className="secret-admin-item">
                <p className="secret-admin-item-msg handwritten">{s.message}</p>
                <p className="secret-admin-item-kw">
                  {s.keywords.map((k) => `#${k}`).join(" ") || "— no keywords"}
                </p>
                <div className="secret-admin-item-actions">
                  <button
                    type="button"
                    className="secret-admin-small-btn"
                    onClick={() => startEdit(s)}
                    disabled={busy}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="secret-admin-small-btn is-danger"
                    onClick={() => handleDelete(s.id)}
                    disabled={busy}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* QnA */}
      {tab === "qna" && (
        <>
          <div className="secret-admin-form">
            <label className="secret-admin-label">
              {cfg.qnaAdminLabel}
              <textarea
                className="secret-comment-input"
                value={qnaText}
                onChange={(e) => setQnaText(e.target.value)}
                rows={2}
                placeholder="Ask Tanbin a question..."
              />
            </label>
            <div className="secret-admin-actions">
              {qnaEditingId ? (
                <>
                  <button
                    type="button"
                    className="secret-send-btn"
                    onClick={saveQnaEdit}
                    disabled={qnaBusy}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="secret-cancel-btn"
                    onClick={cancelQnaEdit}
                    disabled={qnaBusy}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="secret-send-btn"
                  onClick={handleQnaAdd}
                  disabled={qnaBusy || !qnaText.trim()}
                >
                  {cfg.qnaAdminAddNew}
                </button>
              )}
            </div>
          </div>

          <div className="secret-admin-list">
            {questions.map((q) => {
              const qa = answersMap[q.id] ?? [];
              return (
                <div key={q.id} className="secret-admin-item">
                  <p className="secret-admin-item-msg handwritten">{q.question}</p>
                  <p className="secret-admin-item-kw">
                    {qa.length} answer{qa.length === 1 ? "" : "s"}
                  </p>

                  {qa.length > 0 && (
                    <div className="qna-admin-answers">
                      {qa.map((a) => (
                        <div key={a.id} className="qna-admin-answer">
                          <p className="qna-admin-answer-text handwritten">
                            {a.answer}
                          </p>
                          <p className="qna-admin-answer-time">
                            {new Date(a.created_at).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="secret-admin-item-actions">
                    <button
                      type="button"
                      className="secret-admin-small-btn"
                      onClick={() => startQnaEdit(q)}
                      disabled={qnaBusy}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="secret-admin-small-btn is-danger"
                      onClick={() => handleQnaDelete(q.id)}
                      disabled={qnaBusy}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* COMMENTS */}
      {tab === "comments" && (
        <div className="secret-admin-list">
          {comments.length === 0 && (
            <p className="secret-empty">Tanbin hasn't written anything yet ♡</p>
          )}
          {comments.map((c) => (
            <div key={c.id} className="secret-comment">
              <p className="secret-comment-text handwritten">{c.comment}</p>
              <p className="secret-comment-time">
                {new Date(c.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* REACTIONS */}
      {tab === "reactions" && (
        <div className="secret-admin-list">
          {reactions.length === 0 && (
            <p className="secret-empty">No reactions yet ♡</p>
          )}
          {reactions.map((r) => {
            const relatedSecret = secrets.find((s) => s.id === r.secret_id);
            return (
              <div key={r.id} className="secret-admin-item secret-reaction-item">
                <div className="secret-reaction-head">
                  <span className="secret-reaction-emoji-big">{r.reaction}</span>
                </div>
                <div className="secret-reaction-related">
                  <p className="secret-reaction-related-label">Reacted to:</p>
                  <p className="secret-reaction-related-msg handwritten">
                    {relatedSecret?.message ?? "(secret was deleted)"}
                  </p>
                </div>
                <p className="secret-admin-item-kw secret-reaction-time">
                  {new Date(r.created_at).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* QUIZ */}
      {tab === "quiz" && (
        <div className="secret-admin-list">
          {quizResults.length === 0 && (
            <p className="secret-empty">Tanbin hasn't taken the quiz yet ♡</p>
          )}
          {quizResults.map((q) => {
            const info = getResultInfo(q.result_trait);
            return (
              <div key={q.id} className="secret-quiz-result-item">
                <div className="secret-quiz-result-head">
                  <span className="secret-quiz-result-emoji">
                    {info?.emoji ?? "✨"}
                  </span>
                  <div>
                    <p className="secret-quiz-result-title">
                      {info?.title ?? q.result_trait}
                    </p>
                    <p className="secret-quiz-result-time">
                      {new Date(q.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                <details className="secret-quiz-result-details">
                  <summary>See all {q.answers.length} answers</summary>
                  <ol className="secret-quiz-result-answers">
                    {q.answers.map((a, i) => (
                      <li key={i}>
                        <span className="secret-quiz-answer-label">{a.label}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}