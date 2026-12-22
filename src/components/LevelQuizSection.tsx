import {useEffect, useState} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {buildWhatsAppUrl, FOUNDRY_NAME, QUIZ_QUESTIONS} from '../data/foundryData';

const QUIZ_DURATION_SECONDS = 5 * 60;

interface LevelQuizSectionProps {
  onRecommendEnroll: (fontTitle: string) => void;
  embedded?: boolean;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getRecommendation(score: number): {
  levelLabel: string;
  fontTitle: string;
  summary: string;
} {
  if (score <= 5) {
    return {
      levelLabel: 'Display Explorer Level',
      fontTitle: 'Alphaxen Wolfy',
      summary:
        'Start with a bold, focused display release like Alphaxen Wolfy ($10 – $16) to build confidence pairing expressive headlines with clean copy.',
    };
  }
  if (score <= 10) {
    return {
      levelLabel: 'Brand Systems Level',
      fontTitle: 'Supremetica',
      summary:
        'You have a solid grasp of type fundamentals. Supremetica (36 styles, Hot New on MyFonts) gives you the geometric range to craft complete digital and print identities.',
    };
  }
  return {
    levelLabel: 'Master Type Director Level',
    fontTitle: 'Alovora Next Variable',
    summary:
      'Strong command of typography and licensing. Unlock fluid weight and width control with Alovora Next Variable or the 144-style Phill Formax superfamily.',
  };
}

export function LevelQuizSection({onRecommendEnroll, embedded = false}: LevelQuizSectionProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(QUIZ_DURATION_SECONDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];

  useEffect(() => {
    if (!hasStarted || showResults || isExpired) {
      return;
    }

    const timerId = window.setInterval(() => {
      setTimeLeftSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [hasStarted, showResults, isExpired]);

  useEffect(() => {
    if (hasStarted && !showResults && !isExpired && timeLeftSeconds === 0) {
      setIsExpired(true);
      setAnswers({});
      setCurrentIndex(0);
    }
  }, [hasStarted, showResults, isExpired, timeLeftSeconds]);

  const correctCount = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const answeredCount = Object.keys(answers).length;
  const recommendation = getRecommendation(correctCount);
  const elapsedSeconds = QUIZ_DURATION_SECONDS - timeLeftSeconds;
  const isLowTime = timeLeftSeconds <= 60;

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeftSeconds(QUIZ_DURATION_SECONDS);
    setIsExpired(false);
    setShowResults(false);
    setHasStarted(true);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!hasStarted || isExpired || showResults) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNextOrSubmit = () => {
    if (isExpired) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleEarlySubmit = () => {
    if (isExpired || answeredCount < totalQuestions) return;
    setShowResults(true);
  };

  const whatsAppQuizMessage = `Hi ${FOUNDRY_NAME}, I completed the 5-minute Typography & Licensing Quiz in ${formatTimer(
    elapsedSeconds,
  )} and scored ${correctCount}/${totalQuestions} (${
    recommendation.levelLabel
  }). I would love licensing guidance for "${recommendation.fontTitle}".`;

  const handleStartFromIntro = () => {
    handleStartQuiz();
    window.setTimeout(() => {
      document.getElementById('quiz-card')?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 50);
  };

  return (
    <section
      id="quiz"
      className={
        embedded
          ? 'pt-10 sm:pt-12'
          : 'scroll-mt-20 border-t border-black/10 dark:border-white/10 py-16 sm:py-28 px-5 sm:px-10 md:px-14'
      }
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          {embedded ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
                  Score &amp; Font Pairing Guide
                </p>
                <h2 className="mt-2 text-2xl font-medium text-black dark:text-white">
                  Recommended Releases by Score
                </h2>
              </div>

              <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 text-sm">
                <div className="py-4">
                  <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    0 – 5 Correct · Display Explorer
                  </p>
                  <p className="mt-1 font-medium text-black dark:text-white">
                    Alphaxen Wolfy ($10 – $16)
                  </p>
                  <p className="mt-1 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                    Compact, angular display cut crafted for gaming emblems, posters, and standout logos.
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    6 – 10 Correct · Brand Systems
                  </p>
                  <p className="mt-1 font-medium text-black dark:text-white">
                    Supremetica ($29 · 36 Styles)
                  </p>
                  <p className="mt-1 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                    Crisp neo-grotesque geometric sans designed for digital products and editorial identities.
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    11 – 15 Correct · Type Director
                  </p>
                  <p className="mt-1 font-medium text-black dark:text-white">
                    Alovora Next Variable ($1,444)
                  </p>
                  <p className="mt-1 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                    Continuous weight and width interpolation for enterprise apps and global brand systems.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#1d4ed8] dark:text-[#60a5fa] font-medium tabular-nums">
                03. Typography &amp; Licensing Quiz
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white leading-tight">
                Test your craft in{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  5 minutes
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-black/70 dark:text-white/70 leading-relaxed">
                Answer 15 quick questions covering kerning, variable fonts, OpenType SVG, and commercial licensing to discover your ideal Alphaxen typeface pairing.
              </p>
            </>
          )}

          {!hasStarted && (
            <div className="mt-6 lg:hidden">
              <button
                type="button"
                onClick={handleStartFromIntro}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Start Quiz</span>
              </button>
            </div>
          )}

          <div className="mt-6 sm:mt-8 border-t border-black/10 dark:border-white/10 pt-5 sm:pt-6 space-y-2.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
            <p className="tabular-nums">
              Questions: {totalQuestions} MCQs · Time Limit: 05:00 min
            </p>
            <p>
              The countdown begins as soon as you start—submit all answers before time runs out to unlock detailed explanations and your matched font.
            </p>
          </div>
        </div>

        <div
          id="quiz-card"
          className="scroll-mt-24 lg:col-span-7 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-5 sm:p-9 transition-colors"
        >
          {!hasStarted ? (
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center justify-between gap-4 pb-3.5 sm:pb-5 border-b border-black/10 dark:border-white/10 text-xs text-black/60 dark:text-white/60">
                <span>Assessment Guidelines</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-black dark:text-white tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                  <span>05:00 min</span>
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium text-black dark:text-white">
                  15-Question Timed Typography Quiz
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-black/75 dark:text-white/75 leading-relaxed">
                  Click &ldquo;Start Quiz&rdquo; below to begin the 5-minute countdown. Submit before time expires to review explanations for every question.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-y border-black/10 dark:border-white/10 py-3 sm:py-4 text-xs">
                <div>
                  <p className="text-black/50 dark:text-white/50">Questions</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-black dark:text-white tabular-nums">
                    {totalQuestions} MCQs
                  </p>
                </div>
                <div>
                  <p className="text-black/50 dark:text-white/50">Total Time</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    05:00 min
                  </p>
                </div>
                <div>
                  <p className="text-black/50 dark:text-white/50">On Timeout</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-black dark:text-white leading-snug">
                    Auto-Reset
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartQuiz}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Start Quiz</span>
              </button>
            </div>
          ) : isExpired ? (
            <div className="space-y-6" role="alert">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Time Expired</span>
                </div>
                <span className="text-sm font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                  00:00 left
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-medium text-black dark:text-white">
                  5 minutes ended before submission
                </h3>
                <p className="mt-3 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                  Previous answers have been cleared so your next score accurately reflects a timed run. Restart to receive your personalized font recommendation.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Restart Quiz</span>
                </button>
              </div>
            </div>
          ) : !showResults ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                <span className="text-xs text-black/60 dark:text-white/60">
                  {currentQuestion.category}
                </span>

                <div className="flex items-center gap-4">
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tabular-nums ${
                      isLowTime
                        ? 'text-[#1d4ed8] dark:text-[#60a5fa]'
                        : 'text-black dark:text-white'
                    }`}
                    aria-live="polite"
                  >
                    <Clock
                      className={`w-4 h-4 shrink-0 ${
                        isLowTime
                          ? 'text-[#1d4ed8] dark:text-[#60a5fa]'
                          : 'text-black/65 dark:text-white/65'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Time left: {formatTimer(timeLeftSeconds)}</span>
                    {isLowTime && (
                      <span className="text-xs font-normal">(under 1m)</span>
                    )}
                  </div>

                  <span className="text-xs text-black/60 dark:text-white/60 tabular-nums">
                    Q {currentIndex + 1} / {totalQuestions}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1d4ed8] transition-transform duration-300 origin-left"
                    style={{
                      transform: `scaleX(${(currentIndex + 1) / totalQuestions})`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-black/50 dark:text-white/50 tabular-nums">
                  <span>Progress: {answeredCount} / {totalQuestions} answered</span>
                  <span>Remaining: {formatTimer(timeLeftSeconds)} / 05:00</span>
                </div>
              </div>

              <h3 className="mt-6 text-lg sm:text-xl font-medium text-black dark:text-white leading-relaxed">
                {currentQuestion.prompt}
              </h3>

              <div
                className="mt-6 space-y-3"
                role="radiogroup"
                aria-label={`Question ${currentIndex + 1}`}
              >
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full min-h-[46px] px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#1d4ed8] bg-[#1d4ed8]/[0.08] text-black dark:border-[#60a5fa] dark:bg-[#60a5fa]/15 dark:text-white font-medium'
                          : 'border-black/15 bg-white text-black/80 hover:border-black/35 dark:border-white/15 dark:bg-white/[0.04] dark:text-white/85 dark:hover:border-white/35'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                          isSelected
                            ? 'border-[#1d4ed8] bg-[#1d4ed8]'
                            : 'border-black/25 dark:border-white/30'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className="px-5 py-2.5 rounded-full border border-black/20 text-black hover:bg-black/5 disabled:opacity-40 disabled:cursor-not-allowed dark:border-white/20 dark:text-white dark:hover:bg-white/10 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Previous
                </button>

                <div className="flex items-center gap-3">
                  {answeredCount === totalQuestions && currentIndex < totalQuestions - 1 && (
                    <button
                      type="button"
                      onClick={handleEarlySubmit}
                      className="text-xs sm:text-sm font-medium text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Submit Now
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNextOrSubmit}
                    disabled={selectedOption === undefined}
                    className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {currentIndex === totalQuestions - 1
                        ? 'Submit Answers'
                        : 'Next Question'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
                <div>
                  <p className="text-xs text-[#1d4ed8] dark:text-[#60a5fa] font-medium">
                    {recommendation.levelLabel}
                  </p>
                  <h3 className="mt-1 text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                    Your Score: {correctCount} / {totalQuestions}
                  </h3>
                  <p className="mt-1 text-xs text-black/60 dark:text-white/60 tabular-nums">
                    Completed in: {formatTimer(elapsedSeconds)} / 05:00
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/20 text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retake Quiz</span>
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-white/[0.04] p-5">
                <p className="text-xs text-black/55 dark:text-white/55">
                  Recommended Typeface
                </p>
                <p className="mt-1 text-lg font-medium text-black dark:text-white">
                  {recommendation.fontTitle}
                </p>
                <p className="mt-2 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                  {recommendation.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRecommendEnroll(recommendation.fontTitle)}
                    className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquire About This Font</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(whatsAppQuizMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                    <span>Share Score on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <p className="text-xs font-medium text-black/60 dark:text-white/60">
                  Answers &amp; Explanations
                </p>
                <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userChoice = answers[q.id];
                    const isCorrect = userChoice === q.correctIndex;
                    return (
                      <div key={q.id} className="py-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-xs sm:text-sm font-medium text-black dark:text-white">
                            <span className="tabular-nums mr-1.5">{idx + 1}.</span>
                            {q.prompt}
                          </p>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                              isCorrect
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-[#1d4ed8] dark:text-[#60a5fa]'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Correct</span>
                              </>
                            ) : (
                              <>
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Answer: {q.options[q.correctIndex]}</span>
                              </>
                            )}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
