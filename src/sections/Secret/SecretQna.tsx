// src/sections/Secret/SecretQna.tsx
import { useEffect, useState, useCallback } from "react";
import { journeyConfig } from "../../config/journey.config";
import {
  fetchQuestions,
  fetchAnswers,
  addAnswer,
  type QnaQuestion,
  type QnaAnswer,
} from "../../services/qnaService";
import { pushNotification } from "../../services/notificationService";

export function SecretQna() {
  const cfg = journeyConfig.secret;
  const [questions, setQuestions] = useState<QnaQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, QnaAnswer[]>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [sending, setSending] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const qs = await fetchQuestions();
    setQuestions(qs);
    const map: Record<string, QnaAnswer[]> = {};
    await Promise.all(
      qs.map(async (q) => {
        map[q.id] = await fetchAnswers(q.id);
      })
    );
    setAnswers(map);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSend = async (questionId: string) => {
    const draft = (drafts[questionId] ?? "").trim();
    if (!draft || sending[questionId]) return;

    setSending((s) => ({ ...s, [questionId]: true }));
    try {
      const item = await addAnswer(questionId, draft);
      setAnswers((prev) => ({
        ...prev,
        [questionId]: [...(prev[questionId] ?? []), item],
      }));
      setDrafts((d) => ({ ...d, [questionId]: "" }));

      pushNotification(
        "qna_answer",
        "Tanbin answered a question",
        draft.slice(0, 80) + (draft.length > 80 ? "..." : "")
      );
    } catch (err) {
      console.error("addAnswer:", err);
    } finally {
      setSending((s) => ({ ...s, [questionId]: false }));
    }
  };

  if (loading) {
    return (
      <div className="secret-panel">
        <p className="secret-empty">Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="secret-panel secret-qna-panel">
      <h2 className="secret-panel-title">{cfg.qnaHeading}</h2>
      <p className="secret-qna-subtitle">{cfg.qnaSubtitle}</p>

      {questions.length === 0 && (
        <p className="secret-empty">
          No questions yet. Tasin will add some soon ♡
        </p>
      )}

      <div className="qna-list">
        {questions.map((q) => {
          const qAnswers = answers[q.id] ?? [];
          const draft = drafts[q.id] ?? "";
          const isSending = !!sending[q.id];

          return (
            <div key={q.id} className="qna-item">
              <div className="qna-question-row">
                <span className="qna-q-badge">
                  {q.asked_by === "tasin" ? "Tasin asks" : "Tanbin asks"}
                </span>
                <p className="qna-question handwritten">{q.question}</p>
              </div>

              {qAnswers.length > 0 && (
                <div className="qna-answers">
                  {qAnswers.map((a) => (
                    <div key={a.id} className="qna-answer">
                      <p className="qna-answer-text handwritten">{a.answer}</p>
                      <p className="qna-answer-time">
                        {new Date(a.created_at).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="qna-form">
                <textarea
                  className="secret-comment-input"
                  placeholder={cfg.qnaAnswerPlaceholder}
                  value={draft}
                  onChange={(e) =>
                    setDrafts((d) => ({ ...d, [q.id]: e.target.value }))
                  }
                  rows={2}
                  maxLength={400}
                />
                <button
                  type="button"
                  className="secret-send-btn"
                  onClick={() => handleSend(q.id)}
                  disabled={isSending || !draft.trim()}
                >
                  {isSending ? "Sending..." : cfg.qnaAnswerButton}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}