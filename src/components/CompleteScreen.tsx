import React from 'react';
import { Award, RotateCcw, Home, Trophy, CheckCircle2, Sparkles } from 'lucide-react';
import { GameStats, TOTAL_QUESTIONS } from '../types/game';
import { StarIcon } from './StarIcon';

interface CompleteScreenProps {
  stats: GameStats;
  bestScore: number;
  isNewRecord: boolean;
  largeText: boolean;
  onRestart: () => void;
  onGoHome: () => void;
}

export const CompleteScreen: React.FC<CompleteScreenProps> = ({
  stats,
  bestScore,
  isNewRecord,
  largeText,
  onRestart,
  onGoHome,
}) => {
  return (
    <div className="flex h-full flex-col justify-between px-4 py-3 sm:px-5 sm:py-4">
      {/* Header Celebration */}
      <header className="shrink-0 text-center">
        <div className="mb-1 flex items-center justify-center gap-3 text-[#FFD54A]" aria-hidden="true">
          <StarIcon index={0} className="h-8 w-8 animate-star-twinkle text-[#54D6FF]" />
          <Award className="h-10 w-10 text-[#FFD54A]" />
          <StarIcon index={1} className="h-8 w-8 animate-star-twinkle text-[#4ADE80]" />
        </div>
        <h1
          className={`font-extrabold tracking-tight text-[#FFD54A] text-balance ${
            largeText ? 'text-[34px] leading-[1.15]' : 'text-[32px] leading-[1.15]'
          }`}
        >
          축하합니다!
          <br />
          별빛 기억력 여행 완료!
        </h1>
        {isNewRecord && (
          <p className="mt-1 flex items-center justify-center gap-1.5 text-[20px] font-extrabold text-[#4ADE80]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span>최고 점수 경신!</span>
          </p>
        )}
      </header>

      {/* Score Summary Block */}
      <section
        aria-label="게임 결과"
        className="my-auto rounded-3xl border-2 border-[#30477E] bg-[#16244A] px-4 py-3.5"
      >
        {/* Main Total Score */}
        <div className="border-b border-white/15 pb-2.5 text-center">
          <p className="text-[20px] font-semibold text-[#54D6FF]">총점</p>
          <p className="tabular-nums mt-0.5 text-[42px] font-extrabold leading-none text-[#FFD54A]">
            {stats.score.toLocaleString()}점
          </p>
        </div>

        {/* Detail Metrics (Clean rows, tabular-nums >= 30px) */}
        <div className="mt-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[22px] font-semibold text-white">
              <CheckCircle2 className="h-6 w-6 text-[#4ADE80]" aria-hidden="true" />
              정답 문제 수
            </span>
            <span className="tabular-nums text-[30px] font-extrabold text-white">
              {stats.correctCount} / {TOTAL_QUESTIONS}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[22px] font-semibold text-white">첫 시도 정답 수</span>
            <span className="tabular-nums text-[30px] font-extrabold text-[#54D6FF]">
              {stats.firstTryCount}회
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-2">
            <span className="flex items-center gap-2 text-[22px] font-semibold text-[#FFD54A]">
              <Trophy className="h-6 w-6" aria-hidden="true" />
              최고 점수
            </span>
            <span className="tabular-nums text-[30px] font-extrabold text-[#FFD54A]">
              {bestScore.toLocaleString()}점
            </span>
          </div>
        </div>
      </section>

      {/* Warm Completion Messages */}
      <div className="shrink-0 py-1 text-center">
        <p className={`font-bold text-white ${largeText ? 'text-[23px]' : 'text-[22px]'}`}>
          끝까지 도전하셨네요!
        </p>
        <p className="text-[19px] font-medium text-white/90">
          오늘도 즐거운 두뇌운동을 마쳤습니다.
        </p>
        <p className="text-[19px] font-medium text-[#54D6FF]">
          다음에는 더 높은 점수에 도전해보세요!
        </p>
      </div>

      {/* Bottom Action Buttons (>= 68px height, >= 12px gap, always visible without scroll) */}
      <div className="shrink-0 flex flex-col gap-3 pt-1">
        <button
          type="button"
          onClick={onRestart}
          className="flex min-h-[68px] w-full items-center justify-center gap-3 rounded-2xl bg-[#FFD54A] px-6 text-[25px] font-extrabold text-[#101A35] shadow-lg transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-white"
        >
          <RotateCcw className="h-7 w-7" aria-hidden="true" />
          <span>다시 시작하기</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="flex min-h-[68px] w-full items-center justify-center gap-3 rounded-2xl border-2 border-white/30 bg-[#1B2C58] px-6 text-[24px] font-bold text-white transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A]"
        >
          <Home className="h-7 w-7" aria-hidden="true" />
          <span>첫 화면으로</span>
        </button>
      </div>
    </div>
  );
};
