import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Volume2,
  VolumeX,
  Type,
  Video,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Eye,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  QUESTION_CONFIGS,
  TOTAL_QUESTIONS,
  CORRECT_MESSAGES,
  RETRY_MESSAGES,
  STAR_LABELS,
  PlayPhase,
  GameStats,
  generateStarSequence,
  pickRandomMessage,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import { StarIcon, StarParticles } from './StarIcon';

interface GameScreenProps {
  soundEnabled: boolean;
  largeText: boolean;
  videoMode: boolean;
  onToggleSound: () => void;
  onToggleLargeText: () => void;
  onToggleVideoMode: () => void;
  onOpenHowToPlay: () => void;
  onRestartGame: () => void;
  onCompleteGame: (finalStats: GameStats) => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  soundEnabled,
  largeText,
  videoMode,
  onToggleSound,
  onToggleLargeText,
  onToggleVideoMode,
  onOpenHowToPlay,
  onRestartGame,
  onCompleteGame,
}) => {
  const [questionIndex, setQuestionIndex] = useState(0); // 0..9
  const [phase, setPhase] = useState<PlayPhase>('READY');
  const [sequence, setSequence] = useState<number[]>([]);
  const [activeShowStar, setActiveShowStar] = useState<number | null>(null);
  const [userInputs, setUserInputs] = useState<number[]>([]);
  const [wrongStar, setWrongStar] = useState<number | null>(null);
  const [isFirstAttempt, setIsFirstAttempt] = useState(true);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [earnedBanner, setEarnedBanner] = useState('');
  const [stageTransitioning, setStageTransitioning] = useState(false);

  const [stats, setStats] = useState<GameStats>({
    score: 0,
    correctCount: 0,
    firstTryCount: 0,
    streak: 0,
    bonusCount: 0,
  });

  const timersRef = useRef<number[]>([]);
  const runIdRef = useRef(0);
  const prevFirstStarRef = useRef<number | undefined>(undefined);

  const config = QUESTION_CONFIGS[questionIndex];

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // 별빛 순서 재생 함수
  const playSequence = useCallback(
    (seq: number[], litMs: number, gapMs: number) => {
      clearAllTimers();
      runIdRef.current += 1;
      const myRunId = runIdRef.current;

      setPhase('SHOWING');
      setUserInputs([]);
      setWrongStar(null);
      setActiveShowStar(null);

      // 첫 번째 별이 켜지기 전 잠시 준비 시간
      let cursor = 520;

      seq.forEach((starIdx) => {
        schedule(() => {
          if (runIdRef.current !== myRunId) return;
          setActiveShowStar(starIdx);
          soundEngine.playStarTone(starIdx);
        }, cursor);

        cursor += litMs;

        schedule(() => {
          if (runIdRef.current !== myRunId) return;
          setActiveShowStar(null);
        }, cursor);

        cursor += gapMs;
      });

      schedule(() => {
        if (runIdRef.current !== myRunId) return;
        setActiveShowStar(null);
        setPhase('INPUT');
      }, cursor + 120);
    },
    [clearAllTimers, schedule]
  );

  // 문제 초기화 및 시작
  const startQuestion = useCallback(
    (qIdx: number) => {
      const cfg = QUESTION_CONFIGS[qIdx];
      const newSeq = generateStarSequence(cfg.starCount, prevFirstStarRef.current);
      prevFirstStarRef.current = newSeq[0];

      setSequence(newSeq);
      setUserInputs([]);
      setWrongStar(null);
      setIsFirstAttempt(true);
      setFeedbackMessage('');
      setEarnedBanner('');
      setPhase('READY');

      playSequence(newSeq, cfg.litDurationMs, cfg.gapDurationMs);
    },
    [playSequence]
  );

  useEffect(() => {
    startQuestion(0);
    return () => {
      clearAllTimers();
    };
  }, [startQuestion, clearAllTimers]);

  // 별 버튼 터치 핸들러
  const handleStarTap = (starIdx: number) => {
    if (phase !== 'INPUT') return;

    const currentStep = userInputs.length;
    const expectedStar = sequence[currentStep];

    if (starIdx === expectedStar) {
      const nextInputs = [...userInputs, starIdx];
      setUserInputs(nextInputs);
      soundEngine.playStarTone(starIdx);

      // 모든 순서 정답 완료!
      if (nextInputs.length === sequence.length) {
        const gainedBase = isFirstAttempt ? 100 : 60;
        const nextStreak = isFirstAttempt ? stats.streak + 1 : 0;
        const gotStreakBonus = isFirstAttempt && nextStreak > 0 && nextStreak % 3 === 0;
        const bonusPoints = gotStreakBonus ? 50 : 0;
        const totalGained = gainedBase + bonusPoints;

        const nextStats: GameStats = {
          score: stats.score + totalGained,
          correctCount: stats.correctCount + 1,
          firstTryCount: stats.firstTryCount + (isFirstAttempt ? 1 : 0),
          streak: nextStreak,
          bonusCount: stats.bonusCount + (gotStreakBonus ? 1 : 0),
        };

        setStats(nextStats);
        setPhase('CORRECT');
        setFeedbackMessage(pickRandomMessage(CORRECT_MESSAGES));

        if (gotStreakBonus) {
          setEarnedBanner(`+${gainedBase}점 + 연속 정답 보너스 50점!`);
        } else {
          setEarnedBanner(`+${gainedBase}점 획득!`);
        }

        // 효과음 분기: 10번 완료 / 단계 통과(3번, 7번) / 일반 정답
        if (questionIndex === TOTAL_QUESTIONS - 1) {
          soundEngine.playGameComplete();
        } else if (questionIndex === 2 || questionIndex === 6) {
          soundEngine.playStageClear();
        } else {
          soundEngine.playCorrect();
        }
      }
    } else {
      // 오답 시 부드럽고 격려하는 피드백
      soundEngine.playGentleRetry();
      setWrongStar(starIdx);
      setIsFirstAttempt(false);
      setStats((prev) => ({ ...prev, streak: 0 }));
      setPhase('RETRY');
      setFeedbackMessage(pickRandomMessage(RETRY_MESSAGES));
      setEarnedBanner('');
    }
  };

  // [별빛 다시 보기]
  const handleReplaySequence = () => {
    soundEngine.playButtonClick();
    setIsFirstAttempt(false);
    setFeedbackMessage('');
    setEarnedBanner('');
    playSequence(sequence, config.litDurationMs, config.gapDurationMs);
  };

  // [다시 도전하기]
  const handleRetryInput = () => {
    soundEngine.playButtonClick();
    setIsFirstAttempt(false);
    setUserInputs([]);
    setWrongStar(null);
    setFeedbackMessage('');
    setEarnedBanner('');
    setPhase('INPUT');
  };

  // [다음 문제] 또는 [결과 보기]
  const handleNextQuestion = () => {
    soundEngine.playButtonClick();
    if (questionIndex >= TOTAL_QUESTIONS - 1) {
      onCompleteGame(stats);
      return;
    }

    const nextIdx = questionIndex + 1;
    const isChangingStage = QUESTION_CONFIGS[nextIdx].stage !== config.stage;

    if (isChangingStage) {
      setStageTransitioning(true);
      schedule(() => {
        setStageTransitioning(false);
        setQuestionIndex(nextIdx);
        startQuestion(nextIdx);
      }, 320);
    } else {
      setQuestionIndex(nextIdx);
      startQuestion(nextIdx);
    }
  };

  // 안내 문구 계산 (일반 모드 vs 영상 모드)
  const getPromptText = (): string => {
    if (videoMode) {
      if (phase === 'READY' || phase === 'SHOWING') return '반짝이는 별을 잘 기억하세요!';
      if (phase === 'INPUT') return '반짝인 순서대로 별을 눌러주세요!';
      if (phase === 'CORRECT') {
        if (questionIndex === 2 || questionIndex === 6) {
          return '다음 단계에 도전해보세요!';
        }
        return '정답입니다! 정말 대단하세요!';
      }
      return '괜찮아요! 천천히 다시 기억해보세요!';
    }

    if (phase === 'READY' || phase === 'SHOWING') {
      return `별빛 ${config.starCount}개가 순서대로 반짝입니다`;
    }
    if (phase === 'INPUT') {
      return '이제 반짝였던 순서대로 눌러보세요!';
    }
    if (phase === 'CORRECT') {
      return feedbackMessage;
    }
    return feedbackMessage;
  };

  const progressPercent = ((questionIndex + (phase === 'CORRECT' ? 1 : 0)) / TOTAL_QUESTIONS) * 100;

  return (
    <div
      className={`flex h-full flex-col justify-between px-3.5 py-3 sm:px-4 sm:py-4 transition-opacity duration-300 ${
        stageTransitioning ? 'opacity-30' : 'opacity-100'
      }`}
    >
      {/* Top Area: Utility Controls (Hidden/Simplified in Video Mode) + Main HUD */}
      <div className="shrink-0 space-y-2.5">
        {!videoMode ? (
          <div className="grid grid-cols-5 gap-1.5" role="toolbar" aria-label="게임 편의 기능">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? '소리 끄기' : '소리 켜기'}
              className="flex min-h-[46px] flex-col items-center justify-center rounded-xl border border-white/20 bg-[#17264D] px-1 py-1 text-[13px] font-bold text-white transition-transform active:scale-95"
            >
              {soundEnabled ? (
                <Volume2 className="h-5 w-5 text-[#54D6FF]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-5 w-5 text-white/60" aria-hidden="true" />
              )}
              <span className="mt-0.5 whitespace-nowrap">{soundEnabled ? '소리켬' : '소리끔'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLargeText}
              aria-pressed={largeText}
              aria-label="큰 글씨 모드 전환"
              className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl border px-1 py-1 text-[13px] font-bold transition-transform active:scale-95 ${
                largeText
                  ? 'border-[#FFD54A] bg-[#26396E] text-[#FFD54A]'
                  : 'border-white/20 bg-[#17264D] text-white'
              }`}
            >
              <Type className="h-5 w-5" aria-hidden="true" />
              <span className="mt-0.5 whitespace-nowrap">큰글씨</span>
            </button>

            <button
              type="button"
              onClick={onToggleVideoMode}
              aria-pressed={videoMode}
              aria-label="영상 모드 켜기"
              className="flex min-h-[46px] flex-col items-center justify-center rounded-xl border border-white/20 bg-[#17264D] px-1 py-1 text-[13px] font-bold text-white transition-transform active:scale-95"
            >
              <Video className="h-5 w-5 text-[#4ADE80]" aria-hidden="true" />
              <span className="mt-0.5 whitespace-nowrap">영상모드</span>
            </button>

            <button
              type="button"
              onClick={onOpenHowToPlay}
              aria-label="게임 방법 보기"
              className="flex min-h-[46px] flex-col items-center justify-center rounded-xl border border-white/20 bg-[#17264D] px-1 py-1 text-[13px] font-bold text-white transition-transform active:scale-95"
            >
              <BookOpen className="h-5 w-5 text-[#FFD54A]" aria-hidden="true" />
              <span className="mt-0.5 whitespace-nowrap">게임방법</span>
            </button>

            <button
              type="button"
              onClick={onRestartGame}
              aria-label="게임 다시 시작"
              className="flex min-h-[46px] flex-col items-center justify-center rounded-xl border border-white/20 bg-[#17264D] px-1 py-1 text-[13px] font-bold text-white transition-transform active:scale-95"
            >
              <RotateCcw className="h-5 w-5 text-white/90" aria-hidden="true" />
              <span className="mt-0.5 whitespace-nowrap">다시시작</span>
            </button>
          </div>
        ) : (
          /* Video Mode Title Bar: Clean game title + discreet exit */
          <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#FFD54A]">
              별빛 기억력 여행
            </h1>
            <button
              type="button"
              onClick={onToggleVideoMode}
              aria-label="영상 모드 끄기"
              className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/25 bg-[#182954] px-3 text-[15px] font-bold text-white/90 transition-transform active:scale-95"
            >
              <Video className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
              <span>촬영종료</span>
            </button>
          </div>
        )}

        {/* HUD: Stage, Question, Score & Big Progress Bar */}
        <section
          aria-label="진행 상황 및 점수"
          className="rounded-2xl border border-[#2C4278] bg-[#152244] px-3.5 py-2.5"
        >
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-[17px] font-bold text-[#54D6FF]">
                <span>{config.stage}단계 / 3단계</span>
                <span aria-hidden="true">·</span>
                <span>{config.stageName}</span>
              </div>
              <div className="tabular-nums mt-0.5 text-[30px] font-extrabold leading-none text-white">
                {config.questionNumber}번{' '}
                <span className="text-[20px] font-semibold text-white/75">
                  / 총 {TOTAL_QUESTIONS}문제
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[16px] font-semibold text-white/80">현재 점수</div>
              <div className="tabular-nums text-[32px] font-extrabold leading-none text-[#FFD54A]">
                {stats.score.toLocaleString()}점
              </div>
            </div>
          </div>

          {/* Large Progress Bar */}
          <div
            className="mt-2.5 h-3.5 w-full overflow-hidden rounded-full bg-[#0C142B]"
            role="progressbar"
            aria-valuenow={questionIndex + (phase === 'CORRECT' ? 1 : 0)}
            aria-valuemin={0}
            aria-valuemax={TOTAL_QUESTIONS}
            aria-label="문제 진행률"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#54D6FF] to-[#FFD54A] transition-all duration-300"
              style={{ width: `${Math.max(8, progressPercent)}%` }}
            />
          </div>
        </section>
      </div>

      {/* Prompt / Feedback Banner (Non-Video Mode shows here; Video Mode shows bold caption at bottom too) */}
      {!videoMode && (
        <div className="my-1 flex min-h-[52px] flex-col items-center justify-center px-1 text-center">
          <p
            className={`font-extrabold text-balance ${
              phase === 'CORRECT'
                ? 'text-[#4ADE80]'
                : phase === 'RETRY'
                  ? 'text-[#FDBA74]'
                  : phase === 'INPUT'
                    ? 'text-[#FFD54A]'
                    : 'text-[#54D6FF]'
            } ${largeText ? 'text-[24px] leading-snug' : 'text-[22px] leading-snug'}`}
          >
            {getPromptText()}
          </p>
          {earnedBanner && phase === 'CORRECT' && (
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[19px] font-extrabold text-[#FFD54A]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span>{earnedBanner}</span>
            </p>
          )}
        </div>
      )}

      {/* Center 3x3 Star Grid */}
      <main className="my-auto flex items-center justify-center py-0.5">
        <div
          className="grid w-full max-w-[min(348px,43dvh)] grid-cols-3 gap-3 sm:gap-3.5"
          role="group"
          aria-label="3x3 별빛 기억 판"
        >
          {Array.from({ length: 9 }, (_, idx) => {
            const isShowing = activeShowStar === idx;
            const userOrderIndex = userInputs.indexOf(idx);
            const isSelected = userOrderIndex !== -1;
            const isWrong = wrongStar === idx && phase === 'RETRY';
            const isCorrectAll = phase === 'CORRECT' && isSelected;
            const isInteractive = phase === 'INPUT' && !isSelected;

            let cardClasses =
              'border-[#2F4782] bg-[#182852] text-[#7BDFFF] hover:border-[#54D6FF]/70';
            let inlineShadow: string | undefined;

            if (isShowing) {
              cardClasses =
                'border-[#FFF5B8] bg-[#FFD54A] text-[#101A35] scale-[1.07] z-10';
              inlineShadow = '0 0 28px rgba(255, 213, 74, 0.88), 0 0 54px rgba(84, 214, 255, 0.45)';
            } else if (isCorrectAll) {
              cardClasses =
                'border-[#86EFAC] bg-[#166534] text-[#4ADE80] animate-star-pop';
              inlineShadow = '0 0 22px rgba(74, 222, 128, 0.65)';
            } else if (isWrong) {
              cardClasses =
                'border-[#FDBA74] bg-[#43261A] text-[#FDBA74]';
              inlineShadow = '0 0 18px rgba(253, 186, 116, 0.45)';
            } else if (isSelected) {
              cardClasses =
                'border-[#54D6FF] bg-[#1F3A75] text-[#FFD54A] animate-star-pop';
              inlineShadow = '0 0 18px rgba(84, 214, 255, 0.5)';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleStarTap(idx)}
                disabled={phase !== 'INPUT'}
                aria-label={`${STAR_LABELS[idx]}${
                  isSelected ? `, ${userOrderIndex + 1}번째로 선택됨` : ''
                }`}
                style={inlineShadow ? { boxShadow: inlineShadow } : undefined}
                className={`relative flex aspect-square min-h-[68px] w-full flex-col items-center justify-center rounded-3xl border-[3px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#FFD54A] ${
                  isInteractive ? 'cursor-pointer active:scale-[0.92]' : 'cursor-default'
                } ${cardClasses}`}
              >
                <StarIcon
                  index={idx}
                  className={`transition-transform duration-200 ${
                    isShowing ? 'h-14 w-14 scale-110' : 'h-12 w-12 sm:h-14 sm:w-14'
                  }`}
                />

                {/* 선택 순서 번호 표시 */}
                {isSelected && (
                  <span className="tabular-nums absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#FFD54A] text-[18px] font-extrabold text-[#101A35] shadow">
                    {userOrderIndex + 1}
                  </span>
                )}

                {/* 정답 시 반짝이는 입자 효과 (10번 마지막 문제는 전체 축하 효과) */}
                <StarParticles
                  active={
                    phase === 'CORRECT' &&
                    (isSelected || questionIndex === TOTAL_QUESTIONS - 1)
                  }
                />
              </button>
            );
          })}
        </div>
      </main>

      {/* Bottom Zone: Phase-Specific Action Buttons (>= 68px) or Video Mode Narration */}
      <footer className="shrink-0 pt-1">
        {phase === 'CORRECT' ? (
          <div className="space-y-2">
            {videoMode && (
              <p className="text-center text-[23px] font-extrabold text-[#4ADE80]">
                {getPromptText()}
              </p>
            )}
            <button
              type="button"
              onClick={handleNextQuestion}
              className="flex min-h-[68px] w-full items-center justify-center gap-3 rounded-2xl bg-[#22C55E] px-6 text-[25px] font-extrabold text-[#071B0E] shadow-[0_6px_20px_rgba(34,197,94,0.35)] transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>
                {questionIndex === TOTAL_QUESTIONS - 1 ? '결과 보기' : '다음 문제'}
              </span>
              <ArrowRight className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
        ) : phase === 'RETRY' ? (
          <div className="space-y-2">
            {videoMode && (
              <p className="text-center text-[22px] font-extrabold text-[#FDBA74]">
                {getPromptText()}
              </p>
            )}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleReplaySequence}
                className="flex min-h-[68px] items-center justify-center gap-1.5 rounded-2xl border-2 border-[#54D6FF] bg-[#1A3366] px-2 text-[17px] font-extrabold text-white transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A] min-[375px]:text-[20px]"
              >
                <Eye className="h-5 w-5 shrink-0 text-[#54D6FF] sm:h-6 sm:w-6" aria-hidden="true" />
                <span className="whitespace-nowrap">별빛 다시 보기</span>
              </button>

              <button
                type="button"
                onClick={handleRetryInput}
                className="flex min-h-[68px] items-center justify-center gap-1.5 rounded-2xl bg-[#FFD54A] px-2 text-[17px] font-extrabold text-[#101A35] transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-white min-[375px]:text-[20px]"
              >
                <RefreshCw className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
                <span className="whitespace-nowrap">다시 도전하기</span>
              </button>
            </div>
          </div>
        ) : videoMode ? (
          /* Video Mode Live Situation Caption */
          <div className="flex min-h-[68px] items-center justify-center rounded-2xl border border-[#2C4278] bg-[#152244] px-4 text-center">
            <p
              className={`font-extrabold ${
                phase === 'INPUT' ? 'text-[#FFD54A]' : 'text-[#54D6FF]'
              } ${largeText ? 'text-[25px]' : 'text-[23px]'}`}
            >
              {getPromptText()}
            </p>
          </div>
        ) : (
          /* Normal Mode Step Indicator during Watching / Input */
          <div className="flex min-h-[68px] items-center justify-between rounded-2xl border border-white/10 bg-[#142040] px-4">
            <span className="text-[20px] font-semibold text-white/90">
              {phase === 'INPUT' ? '눌러본 별' : '기억할 별 개수'}
            </span>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {sequence.map((_, i) => {
                  const filled = i < userInputs.length;
                  return (
                    <span
                      key={i}
                      className={`h-3.5 w-3.5 rounded-full transition-colors ${
                        filled ? 'bg-[#FFD54A]' : 'bg-white/25'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="tabular-nums text-[26px] font-extrabold text-[#FFD54A]">
                {phase === 'INPUT' ? `${userInputs.length} / ${sequence.length}` : `${sequence.length}개`}
              </span>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
};
