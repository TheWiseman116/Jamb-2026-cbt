import { useState, useEffect, useCallback } from "react";
import { generateMockQuestions, Question, SubjectName } from "../data/questions";

type QuizState = "setup" | "running" | "finished";

export interface SubjectResult {
  correct: number;
  total: number;
  scaledScore: number;   // score out of 100
}

export interface QuizResults {
  scaledTotal: number;             // out of 400
  subjectBreakdown: Record<SubjectName, SubjectResult>;
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>("setup");
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectName[]>(["English Language"]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const TOTAL_TIME = 120 * 60;
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  const startQuiz = useCallback((subjects: SubjectName[]) => {
    const generated = generateMockQuestions(subjects);
    setSelectedSubjects(subjects);
    setQuestions(generated);
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeft(TOTAL_TIME);
    setState("running");
  }, []);

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }, []);

  const nextQuestion = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
  }, [questions.length]);

  const prevQuestion = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  }, [questions.length]);

  const submitQuiz = useCallback(() => {
    setState("finished");
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (state === "running" && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            submitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [state, timeLeft, submitQuiz]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getResults = (): QuizResults | null => {
    if (state !== "finished") return null;

    const breakdown: Partial<Record<SubjectName, SubjectResult>> = {};

    selectedSubjects.forEach(sub => {
      breakdown[sub] = { correct: 0, total: 0, scaledScore: 0 };
    });

    questions.forEach(q => {
      if (breakdown[q.subject]) {
        breakdown[q.subject]!.total += 1;
        if (answers[q.id] === q.correctOptionIndex) {
          breakdown[q.subject]!.correct += 1;
        }
      }
    });

    // Scale each subject to 100, total to 400
    let scaledTotal = 0;
    Object.values(breakdown).forEach(stat => {
      if (stat) {
        stat.scaledScore = stat.total > 0
          ? Math.round((stat.correct / stat.total) * 100)
          : 0;
        scaledTotal += stat.scaledScore;
      }
    });

    return {
      scaledTotal,
      subjectBreakdown: breakdown as Record<SubjectName, SubjectResult>,
    };
  };

  return {
    state,
    questions,
    currentIndex,
    currentQuestion: questions[currentIndex],
    answers,
    timeLeft,
    formattedTime: formatTime(timeLeft),
    selectedSubjects,
    startQuiz,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    goToQuestion,
    submitQuiz,
    results: getResults(),
    reset: () => setState("setup"),
  };
}
