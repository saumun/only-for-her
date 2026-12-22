// src/sections/Secret/PersonalityTest.tsx
import { useMemo, useState } from "react";
import { journeyConfig } from "../../config/journey.config";
import { saveQuizResult } from "../../services/secretService";

interface QuizOption {
  id: string;
  label: string;
  emoji: string;
  traits: Partial<Record<TraitKey, number>>;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

type TraitKey = "dreamy" | "kind" | "chaotic" | "creative" | "warm" | "brave";

type TestState = "intro" | "quiz" | "result";

interface AnswerRecord {
  questionId: string;
  optionId: string;
  label: string;
}

export function PersonalityTest() {
  const cfg = journeyConfig.personalityTest;

  const [state, setState] = useState<TestState>("intro");
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState<Record<TraitKey, number>>({
    dreamy: 0,
    kind: 0,
    chaotic: 0,
    creative: 0,
    warm: 0,
    brave: 0,
  });
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const total = cfg.questions.length;
  const question = cfg.questions[index];

  const predictedTrait = useMemo<TraitKey | null>(() => {
    if (answers.length < 2) return null;
    const entries = Object.entries(scores) as [TraitKey, number][];
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
  }, [scores, answers]);

  const startQuiz = () => {
    setState("quiz");
    setIndex(0);
    setScores({ dreamy: 0, kind: 0, chaotic: 0, creative: 0, warm: 0, brave: 0 });
    setAnswers([]);
    setSaved(false);
  };

  const handlePick = async (opt: QuizOption) => {
    const newScores = { ...scores };
    (Object.keys(opt.traits) as TraitKey[]).forEach((k) => {
      newScores[k] += opt.traits[k] ?? 0;
    });
    setScores(newScores);

    const newAnswers = [
      ...answers,
      {
        questionId: question.id,
        optionId: opt.id,
        label: opt.label,
      },
    ];
    setAnswers(newAnswers);

    if (index + 1 >= total) {
      // Calculate final result
      const entries = Object.entries(newScores) as [TraitKey, number][];
      entries.sort((a, b) => b[1] - a[1]);
      const finalTrait = entries[0][0];

      setState("result");

      // Save to Supabase
      setSaving(true);
      try {
        await saveQuizResult(finalTrait, newAnswers);
        setSaved(true);
      } catch (err) {
        console.error("Quiz save failed:", err);
      } finally {
        setSaving(false);
      }
    } else {
      setIndex((i) => i + 1);
    }
  };

  const resultTrait: TraitKey = useMemo(() => {
    const entries = Object.entries(scores) as [TraitKey, number][];
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
  }, [scores]);

  const resultInfo = cfg.results[resultTrait];

  // ---------- INTRO ----------
  if (state === "intro") {
    return (
      <div className="secret-panel quiz-panel">
        <div className="quiz-header">
          <span className="quiz-badge">🧠 {cfg.badge}</span>
          <h2 className="secret-panel-title">{cfg.title}</h2>
          <p className="quiz-intro">{cfg.intro}</p>
        </div>
        <div className="quiz-meta">
          <span>{total} questions</span>
          <span>·</span>
          <span>~2 minutes</span>
        </div>
        <button type="button" className="secret-next-btn" onClick={startQuiz}>
          {cfg.startButton} ✦
        </button>
      </div>
    );
  }

  // ---------- QUIZ ----------
  if (state === "quiz") {
    const progress = (index / total) * 100;
    const predictionLine = predictedTrait
      ? cfg.predictions[predictedTrait]
      : cfg.predictions.thinking;

    return (
      <div className="secret-panel quiz-panel">
        <div className="quiz-progress">
          <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="quiz-counter">
          {index + 1} / {total}
        </p>

        <div className="quiz-prediction">
          <span className="quiz-prediction-dot" />
          <span className="quiz-prediction-text handwritten">{predictionLine}</span>
        </div>

        <h3 className="quiz-question">{question.question}</h3>

        <div className="quiz-options">
          {question.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="quiz-option"
              onClick={() => handlePick(opt)}
            >
              <span className="quiz-option-emoji">{opt.emoji}</span>
              <span className="quiz-option-label">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ---------- RESULT ----------
  return (
    <div className="secret-panel quiz-panel quiz-result-panel">
      <div className="quiz-result-top">
        <span className="quiz-result-emoji">{resultInfo.emoji}</span>
        <p className="quiz-result-eyebrow">{cfg.resultEyebrow}</p>
        <h2 className="quiz-result-title">{resultInfo.title}</h2>
        <p className="quiz-result-subtitle handwritten">{resultInfo.subtitle}</p>
      </div>

      <div className="quiz-result-body">
        <p>{resultInfo.description}</p>
        <div className="quiz-result-traits">
          {resultInfo.traits.map((t) => (
            <span key={t} className="quiz-result-trait">
              {t}
            </span>
          ))}
        </div>
        <p className="quiz-result-signoff handwritten">{resultInfo.signoff}</p>
      </div>

      {saving && <p className="quiz-saving">Saving your result...</p>}
      {saved && <p className="quiz-saved">✓ Thanks dear</p>}

      <div className="quiz-result-actions">
        <button type="button" className="secret-next-btn" onClick={startQuiz}>
          🔁 {cfg.retryButton}
        </button>
      </div>
    </div>
  );
}