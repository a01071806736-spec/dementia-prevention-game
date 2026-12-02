import React from 'react';
import { Volume2, VolumeX, BookOpen, Type, Video, Trophy } from 'lucide-react';
import { StarIcon } from './StarIcon';

interface StartScreenProps {
  bestScore: number;
  soundEnabled: boolean;
  largeText: boolean;
  videoMode: boolean;
  onStartGame: () => void;
  onOpenHowToPlay: () => void;
  onToggleSound: () => void;
  onToggleLargeText: () => void;
  onToggleVideoMode: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  bestScore,
  soundEnabled,
  largeText,
  videoMode,
  onStartGame,
  onOpenHowToPlay,
  onToggleSound,
  onToggleLargeText,
  onToggleVideoMode,
}) => {
  return (
    <div className="flex h-full flex-col justify-between px-4 py-3 sm:px-5 sm:py-4">
      {/* Top Hero Title & Slogan */}
      <header className="shrink-0 text-center">
        <p className="text-[16px] font-semibold tracking-wide text-[#54D6FF] sm:text-[18px]">
          나이는 숫자, 기억력은 도전입니다!
        </p>
        <h1
          className={`mt-1 font-extrabold tracking-tight text-[#FFD54A] text-balance ${
            largeText ? 'text-[36px] leading-[1.15]' : 'text-[32px] leading-[1.18]'
          }`}
        >
          별빛 기억력 여행
        </h1>
        <p
          className={`mt-1.5 font-semibold text-white text-balance ${
            largeText ? 'text-[23px] leading-snug' : 'text-[22px] leading-snug'
          }`}
        >
          반짝이는 별을 기억하고 순서대로 눌러보세요!
        </p>
      </header>

      {/* Center Constellation Visual (5 glowing stars) & Best Score */}
      <div className="my-auto flex flex-col items-center justify-center py-1" aria-hidden="true">
        <div className="relative flex h-[76px] w-full max-w-[310px] items-center justify-center sm:h-[92px]">
          <svg
            viewBox="0 0 320 92"
            className="absolute inset-0 h-full w-full opacity-35"
            fill="none"
          >
            <path
              d="M40 58 L100 26 L160 48 L220 24 L280 56"
              stroke="#54D6FF"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </svg>

          <div className="relative flex w-full items-center justify-between px-2">
            <div className="animate-star-twinkle mt-4 text-[#54D6FF] drop-shadow-[0_0_12px_rgba(84,214,255,0.75)]">
              <StarIcon index={0} className="h-9 w-9 sm:h-10 sm:w-10" />
            </div>
            <div
              className="animate-star-twinkle -mt-4 text-[#FFD54A] drop-shadow-[0_0_14px_rgba(255,213,74,0.8)]"
              style={{ animationDelay: '0.4s' }}
            >
              <StarIcon index={1} className="h-10 w-10 sm:h-11 sm:w-11" />
            </div>
            <div className="animate-float-gentle text-[#FFD54A] drop-shadow-[0_0_18px_rgba(255,213,74,0.9)]">
              <StarIcon index={4} className="h-12 w-12 sm:h-14 sm:w-14" />
            </div>
            <div
              className="animate-star-twinkle -mt-5 text-[#54D6FF] drop-shadow-[0_0_14px_rgba(84,214,255,0.75)]"
              style={{ animationDelay: '0.8s' }}
            >
              <StarIcon index={3} className="h-10 w-10 sm:h-11 sm:w-11" />
            </div>
            <div
              className="animate-star-twinkle mt-4 text-[#4ADE80] drop-shadow-[0_0_12px_rgba(74,222,128,0.7)]"
              style={{ animationDelay: '1.2s' }}
            >
              <StarIcon index={2} className="h-9 w-9 sm:h-10 sm:w-10" />
            </div>
          </div>
        </div>

        {/* Best Score (Unboxed clean display, tabular-nums >= 30px) */}
        <div className="mt-1 flex items-center justify-center gap-2 text-center">
          <Trophy className="h-7 w-7 text-[#FFD54A]" aria-hidden="true" />
          <span className="text-[22px] font-semibold text-white/90">최고 점수</span>
          <span className="tabular-nums text-[30px] font-extrabold text-[#FFD54A]">
            {bestScore.toLocaleString()}점
          </span>
        </div>
      </div>

      {/* Main Action Buttons (All >= 68px height, >= 12px gap, zero vertical scroll) */}
      <div className="shrink-0 flex flex-col gap-3">
        <button
          type="button"
          onClick={onStartGame}
          className="flex min-h-[68px] w-full items-center justify-center rounded-2xl bg-[#FFD54A] px-6 text-[28px] font-extrabold text-[#101A35] shadow-[0_6px_24px_rgba(255,213,74,0.35)] transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-white"
        >
          게임 시작
        </button>

        {/* 2-column row: 게임 방법 & 영상 모드 */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onOpenHowToPlay}
            className={`flex min-h-[68px] items-center justify-center gap-1.5 rounded-2xl border-2 border-[#54D6FF]/60 bg-[#182852] px-2 font-bold text-white transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A] ${
              largeText
                ? 'text-[19px] min-[375px]:text-[22px]'
                : 'text-[18px] min-[375px]:text-[21px]'
            }`}
          >
            <BookOpen className="h-5 w-5 shrink-0 text-[#54D6FF] sm:h-6 sm:w-6" aria-hidden="true" />
            <span className="whitespace-nowrap">게임 방법</span>
          </button>

          <button
            type="button"
            onClick={onToggleVideoMode}
            aria-pressed={videoMode}
            className={`flex min-h-[68px] items-center justify-center gap-1.5 rounded-2xl border-2 px-2 font-bold transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A] ${
              largeText
                ? 'text-[19px] min-[375px]:text-[22px]'
                : 'text-[18px] min-[375px]:text-[21px]'
            } ${
              videoMode
                ? 'border-[#4ADE80] bg-[#18384A] text-[#4ADE80]'
                : 'border-white/25 bg-[#162347] text-white/95'
            }`}
          >
            <Video className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
            <span className="whitespace-nowrap">
              {videoMode ? '영상 모드 켬' : '영상 모드'}
            </span>
          </button>
        </div>

        {/* 2-column row: 소리 & 큰 글씨 모드 */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className={`flex min-h-[68px] items-center justify-center gap-1.5 rounded-2xl border-2 px-2 font-bold transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A] ${
              largeText
                ? 'text-[18px] min-[375px]:text-[21px]'
                : 'text-[17px] min-[375px]:text-[20px]'
            } ${
              soundEnabled
                ? 'border-[#54D6FF]/70 bg-[#1A2D5C] text-white'
                : 'border-white/25 bg-[#141F3E] text-white/75'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-5 w-5 shrink-0 text-[#54D6FF] sm:h-6 sm:w-6" aria-hidden="true" />
            ) : (
              <VolumeX className="h-5 w-5 shrink-0 text-white/70 sm:h-6 sm:w-6" aria-hidden="true" />
            )}
            <span className="whitespace-nowrap">
              {soundEnabled ? '소리 켜짐' : '소리 꺼짐'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            className={`flex min-h-[68px] items-center justify-center gap-1.5 rounded-2xl border-2 px-2 font-bold transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A] ${
              largeText
                ? 'border-[#FFD54A] bg-[#26386D] text-[#FFD54A] text-[18px] min-[375px]:text-[21px]'
                : 'border-white/25 bg-[#1A2D5C] text-white text-[17px] min-[375px]:text-[20px]'
            }`}
          >
            <Type className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
            <span className="whitespace-nowrap">큰 글씨 모드</span>
          </button>
        </div>

        <p className="text-center text-[12px] leading-snug text-white/60">
          본 게임은 즐거운 두뇌 활동용 오락 콘텐츠이며 의학적 효과를 보장하지 않습니다.
        </p>
      </div>
    </div>
  );
};
