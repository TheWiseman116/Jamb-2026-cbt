import { useState, useMemo } from "react";
import { SUBJECTS, SubjectName } from "../data/questions";
import { useQuiz } from "../hooks/use-quiz";
import { Button } from "../components/button";
import { CalculatorWidget } from "../components/calculator";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, BookOpen } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "../lib/utils";

export default function QuizPage() {
  const quiz = useQuiz();

  if (quiz.state === "setup") return <QuizSetup onStart={quiz.startQuiz} />;
  if (quiz.state === "running") return <QuizInterface quiz={quiz} />;
  if (quiz.state === "finished") return <QuizResults quiz={quiz} />;
  
  return null;
}

function QuizSetup({ onStart }: { onStart: (subjects: SubjectName[]) => void }) {
  const [selected, setSelected] = useState<SubjectName[]>([]);

  const toggleSubject = (subject: SubjectName) => {
    if (subject === "English Language") return;
    if (selected.includes(subject)) {
      setSelected(selected.filter(s => s !== subject));
    } else {
      if (selected.length < 3) setSelected([...selected, subject]);
    }
  };

  const handleStart = () => {
    onStart(["English Language", ...selected]);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border"
      >
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Set Up Your Mock</h1>
        <p className="text-muted-foreground mb-8">
          English Language is compulsory (60 questions). Pick 3 additional subjects (40 questions each) to form your full 180-question exam.
        </p>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-3">Compulsory Subject</h3>
            <div className="p-4 rounded-xl border-2 border-primary bg-primary/5 text-primary font-medium flex items-center justify-between">
              <span>English Language</span>
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-lg">Select 3 More Subjects</h3>
              <span className="text-sm font-medium px-3 py-1 rounded-full bg-muted">
                {selected.length} / 3 Selected
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUBJECTS.filter(s => s !== "English Language").map(subject => {
                const isSelected = selected.includes(subject);
                const isDisabled = !isSelected && selected.length >= 3;
                return (
                  <button
                    key={subject}
                    onClick={() => toggleSubject(subject)}
                    disabled={isDisabled}
                    className={cn(
                      "p-4 rounded-xl border-2 text-left font-medium transition-all duration-200",
                      isSelected 
                        ? "border-primary bg-primary/5 text-primary" 
                        : isDisabled
                          ? "border-border bg-muted/50 text-muted-foreground cursor-not-allowed opacity-60"
                          : "border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground"
                    )}
                  >
                    {subject}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <Button 
            size="lg" 
            onClick={handleStart} 
            disabled={selected.length !== 3}
            className="w-full sm:w-auto"
          >
            {selected.length === 3 ? "Start Exam (2 Hours)" : "Select 3 subjects to start"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

function QuizInterface({ quiz }: { quiz: ReturnType<typeof useQuiz> }) {
  const { 
    questions, currentQuestion, currentIndex, answers, 
    timeLeft, formattedTime, selectAnswer, nextQuestion, 
    prevQuestion, goToQuestion, submitQuiz, selectedSubjects 
  } = quiz;

  const [showPalette, setShowPalette] = useState(false);

  // Group questions by subject
  const subjectGroups = useMemo(() => {
    const groups: { subject: SubjectName; startIndex: number; count: number }[] = [];
    let currentSub = questions[0]?.subject;
    let start = 0;
    
    questions.forEach((q, i) => {
      if (q.subject !== currentSub) {
        groups.push({ subject: currentSub as SubjectName, startIndex: start, count: i - start });
        currentSub = q.subject;
        start = i;
      }
    });
    if (questions.length > 0) {
      groups.push({ subject: currentSub as SubjectName, startIndex: start, count: questions.length - start });
    }
    return groups;
  }, [questions]);

  // Determine which subject tab is currently active
  const activeSubject = currentQuestion?.subject as SubjectName;

  const jumpToSubject = (subject: SubjectName) => {
    const group = subjectGroups.find(g => g.subject === subject);
    if (group) goToQuestion(group.startIndex);
  };

  const isTimeLow = timeLeft < 300;

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col bg-muted/20">
      {/* Quiz Header - Sticky */}
      <div className="sticky top-16 z-40 bg-card border-b border-border shadow-sm">
        {/* Top bar: question counter + timer */}
        <div className="px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-muted-foreground">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <div className={cn(
            "flex items-center gap-2 font-mono text-xl font-bold px-4 py-1.5 rounded-lg transition-colors",
            isTimeLow ? "bg-destructive/10 text-destructive animate-pulse" : "bg-primary/10 text-primary"
          )}>
            <Clock className="w-5 h-5" />
            {formattedTime}
          </div>
        </div>

        {/* Subject Tabs */}
        <div className="flex overflow-x-auto scrollbar-none border-t border-border">
          {subjectGroups.map((group) => {
            const answeredInGroup = questions
              .slice(group.startIndex, group.startIndex + group.count)
              .filter(q => answers[q.id] !== undefined).length;
            const isActive = activeSubject === group.subject;

            return (
              <button
                key={group.subject}
                onClick={() => jumpToSubject(group.subject)}
                className={cn(
                  "flex-shrink-0 flex flex-col items-center px-5 py-2.5 border-b-2 text-sm font-semibold transition-all duration-200 whitespace-nowrap gap-0.5",
                  isActive
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <span>{group.subject}</span>
                <span className={cn(
                  "text-xs font-normal",
                  isActive ? "text-primary/70" : "text-muted-foreground/70"
                )}>
                  {answeredInGroup}/{group.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 flex-1 flex flex-col lg:flex-row gap-6 relative">
        
        {/* Main Question Area */}
        <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
          {/* Subject heading above the question card */}
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold px-4 py-2 rounded-xl text-sm">
              <BookOpen className="w-4 h-4" />
              {currentQuestion?.subject}
            </span>
          </div>

          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border flex-1">
            <h2 className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-foreground">
              {currentQuestion?.text}
            </h2>

            <div className="space-y-3">
              {currentQuestion?.options.map((option, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => selectAnswer(currentQuestion.id, idx)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-4 group",
                      isSelected 
                        ? "border-primary bg-primary/5 text-foreground" 
                        : "border-border bg-background hover:border-primary/40 hover:bg-muted/50"
                    )}
                  >
                    <div className={cn(
                      "shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 transition-colors",
                      isSelected ? "border-primary bg-primary" : "border-muted-foreground group-hover:border-primary/50"
                    )}>
                      {isSelected && <div className="w-2 h-2 bg-background rounded-full" />}
                    </div>
                    <span className="text-base md:text-lg">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={prevQuestion} 
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-5 h-5 mr-1" /> Prev
            </Button>

            <Button 
              variant="outline" 
              className="lg:hidden"
              onClick={() => setShowPalette(!showPalette)}
            >
              Questions Palette
            </Button>

            {currentIndex === questions.length - 1 ? (
              <Button size="lg" variant="destructive" onClick={submitQuiz}>
                Submit Exam
              </Button>
            ) : (
              <Button size="lg" onClick={nextQuestion}>
                Next <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            )}
          </div>
        </div>

        {/* Side Palette (Desktop always visible, Mobile toggleable) */}
        <AnimatePresence>
          {(showPalette || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className={cn(
                "fixed inset-y-0 right-0 z-50 w-80 bg-card border-l border-border shadow-2xl p-4 flex flex-col",
                "lg:relative lg:inset-auto lg:w-72 lg:shadow-none lg:rounded-2xl lg:border lg:h-[calc(100vh-180px)] lg:sticky lg:top-36"
              )}
            >
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <h3 className="font-bold text-lg">Question Palette</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowPalette(false)}>
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                {subjectGroups.map((group) => (
                  <div key={group.subject}>
                    <button
                      onClick={() => {
                        jumpToSubject(group.subject);
                        if (typeof window !== 'undefined' && window.innerWidth < 1024) setShowPalette(false);
                      }}
                      className={cn(
                        "w-full text-left text-sm font-semibold mb-2 sticky top-0 py-1.5 px-2 rounded-lg transition-colors",
                        activeSubject === group.subject
                          ? "bg-primary/10 text-primary"
                          : "bg-card/90 backdrop-blur text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {group.subject}
                    </button>
                    <div className="grid grid-cols-5 gap-2">
                      {Array.from({ length: group.count }).map((_, i) => {
                        const qIndex = group.startIndex + i;
                        const q = questions[qIndex];
                        const isAnswered = answers[q.id] !== undefined;
                        const isCurrent = currentIndex === qIndex;
                        
                        return (
                          <button
                            key={qIndex}
                            onClick={() => {
                              goToQuestion(qIndex);
                              if (typeof window !== 'undefined' && window.innerWidth < 1024) setShowPalette(false);
                            }}
                            className={cn(
                              "h-10 w-full rounded-md text-sm font-medium flex items-center justify-center transition-all",
                              isCurrent 
                                ? "ring-2 ring-primary ring-offset-2 ring-offset-background bg-primary text-primary-foreground" 
                                : isAnswered 
                                  ? "bg-primary/20 text-primary hover:bg-primary/30" 
                                  : "bg-muted text-muted-foreground hover:bg-muted/80 border border-border"
                            )}
                          >
                            {i + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-border">
                <Button variant="destructive" className="w-full" onClick={submitQuiz}>
                  Submit & Finish
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile overlay */}
        {showPalette && (
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setShowPalette(false)}
          />
        )}
      </div>

      {/* Floating Calculator */}
      <CalculatorWidget />
    </div>
  );
}

function QuizResults({ quiz }: { quiz: ReturnType<typeof useQuiz> }) {
  const { results, reset, questions, answers } = quiz;
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "unanswered">("wrong");

  if (!results) return null;

  const percentage = Math.round((results.scaledTotal / 400) * 100);

  const triggerConfetti = () => {
    if (percentage >= 50) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#16a34a', '#22c55e', '#4ade80']
      });
    }
  };

  useMemo(() => {
    setTimeout(triggerConfetti, 500);
  }, []);

  const getScoreColor = (score: number, max: number) => {
    const p = (score / max) * 100;
    if (p >= 70) return "text-green-500";
    if (p >= 50) return "text-yellow-500";
    return "text-destructive";
  };

  const wrongQuestions = questions.filter(q => {
    const userAns = answers[q.id];
    return userAns !== q.correctOptionIndex;
  });
  const unansweredQuestions = questions.filter(q => answers[q.id] === undefined);

  const filteredQuestions = reviewFilter === "wrong"
    ? wrongQuestions
    : reviewFilter === "unanswered"
      ? unansweredQuestions
      : questions;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Exam Results</h1>

        {/* Big total score */}
        <div className="inline-flex items-center justify-center p-8 rounded-full bg-card shadow-xl border-8 border-muted/50 mb-4">
          <div className="text-center">
            <span className={cn("text-6xl font-black block", getScoreColor(results.scaledTotal, 400))}>
              {results.scaledTotal}
            </span>
            <span className="text-muted-foreground font-medium text-lg uppercase tracking-widest">
              Out of 400
            </span>
          </div>
        </div>
        <p className="text-xl font-medium text-muted-foreground">
          Overall: <span className={cn("font-bold", getScoreColor(results.scaledTotal, 400))}>{percentage}%</span>
          &nbsp;·&nbsp; {wrongQuestions.length} wrong &nbsp;·&nbsp; {unansweredQuestions.length} skipped
        </p>
      </motion.div>

      {/* Subject breakdown cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {Object.entries(results.subjectBreakdown).map(([subject, stats]) => (
          <div key={subject} className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col items-center text-center">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 leading-tight">{subject}</span>
            <span className={cn("text-4xl font-black mb-1", getScoreColor(stats.scaledScore, 100))}>
              {stats.scaledScore}
            </span>
            <span className="text-xs text-muted-foreground">out of 100</span>
            <div className="w-full mt-3 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full", stats.scaledScore >= 50 ? "bg-primary" : "bg-destructive")}
                style={{ width: `${stats.scaledScore}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground mt-1">{stats.correct}/{stats.total} correct</span>
          </div>
        ))}
      </div>

      {/* Action */}
      <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <div>
          <h3 className="text-xl font-bold mb-1">Review your mistakes below</h3>
          <p className="text-muted-foreground text-sm">Understanding what you got wrong is the fastest way to improve.</p>
        </div>
        <Button onClick={reset} className="shrink-0">Take Another Mock</Button>
      </div>

      {/* Review Section */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h3 className="text-2xl font-bold">Answer Review</h3>
        <div className="flex gap-2 text-sm font-medium">
          {([
            { key: "wrong", label: `Wrong (${wrongQuestions.length})` },
            { key: "unanswered", label: `Skipped (${unansweredQuestions.length})` },
            { key: "all", label: `All (${questions.length})` },
          ] as const).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setReviewFilter(key)}
              className={cn(
                "px-4 py-1.5 rounded-full border transition-all",
                reviewFilter === key
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-primary" />
          <p className="text-lg font-medium">
            {reviewFilter === "wrong" ? "No wrong answers! 🎉" : "No skipped questions!"}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredQuestions.map((q) => {
            const globalIndex = questions.indexOf(q);
            const userAns = answers[q.id];
            const isCorrect = userAns === q.correctOptionIndex;
            const isUnanswered = userAns === undefined;

            return (
              <div key={q.id} className={cn(
                "bg-card rounded-xl p-6 border-l-4 shadow-sm",
                isCorrect ? "border-l-primary" : isUnanswered ? "border-l-yellow-400" : "border-l-destructive"
              )}>
                <div className="flex gap-3 mb-2">
                  <span className="bg-muted px-2 py-1 rounded text-sm font-bold h-fit shrink-0">
                    Q{globalIndex + 1}
                  </span>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full mr-2">{q.subject}</span>
                    <p className="font-medium text-base mt-2">{q.text}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pl-11 mt-4 mb-2">
                  {q.options.map((opt, optIdx) => {
                    const isThisCorrect = optIdx === q.correctOptionIndex;
                    const isThisSelected = optIdx === userAns;

                    return (
                      <div key={optIdx} className={cn(
                        "px-4 py-2 rounded-lg text-sm border flex items-center gap-2",
                        isThisCorrect
                          ? "bg-primary/10 border-primary text-primary font-semibold"
                          : isThisSelected && !isCorrect
                            ? "bg-destructive/10 border-destructive text-destructive"
                            : "bg-background border-border text-muted-foreground"
                      )}>
                        {isThisCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        {isThisSelected && !isCorrect && <AlertCircle className="w-4 h-4 shrink-0" />}
                        {!isThisCorrect && !isThisSelected && <div className="w-4 h-4 rounded-full border border-current shrink-0" />}
                        {opt}
                      </div>
                    );
                  })}
                </div>

                {/* Correction box — always shown for wrong/unanswered */}
                {!isCorrect && (
                  <div className="ml-11 mt-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span className="font-bold text-sm text-primary">
                        Correct Answer: {q.options[q.correctOptionIndex]}
                      </span>
                    </div>
                    <p className="text-sm text-blue-900 dark:text-blue-200">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
