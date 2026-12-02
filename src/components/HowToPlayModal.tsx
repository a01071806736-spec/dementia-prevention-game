import React from 'react';
import { Eye, Brain, Hand, Award, TrendingUp, X } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartGame?: () => void;
  largeText: boolean;
  showStartButton?: boolean;
}

const STEPS = [
  {
    num: '①',
    text: '별이 반짝이는 모습을 잘 보세요.',
    icon: Eye,
    color: '#54D6FF',
  },
  {
    num: '②',
    text: '별이 사라지면 순서를 기억하세요.',
    icon: Brain,
    color: '#FFD54A',
  },
  {
    num: '③',
    text: '같은 순서대로 별을 눌러주세요.',
    icon: Hand,
    color: '#54D6FF',
  },
  {
    num: '④',
    text: '정답을 맞히면 점수를 얻습니다.',
    icon: Award,
    color: '#4ADE80',
  },
  {
    num: '⑤',
    text: '단계가 높아질수록 기억할 별이 많아집니다.',
    icon: TrendingUp,
    color: '#FFD54A',
  },
];

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
  onStartGame,
  largeText,
  showStartButton = true,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
    >
      <div className="flex max-h-[94dvh] w-full max-w-[420px] flex-col rounded-3xl border-2 border-[#30477E] bg-[#142042] p-5 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
          <h2
            id="how-to-play-title"
            className={`font-bold tracking-tight text-[#FFD54A] ${
              largeText ? 'text-[34px] leading-tight' : 'text-[32px] leading-tight'
            }`}
          >
            게임 방법
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="게임 방법 닫기"
            className="flex min-h-[52px] min-w-[52px] items-center justify-center rounded-2xl border-2 border-white/25 bg-[#1D2E5E] text-white transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#FFD54A]"
          >
            <X className="h-7 w-7" />
          </button>
        </div>

        {/* 5 Clear Steps */}
        <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="flex items-center gap-3.5 rounded-2xl bg-[#1A2A54] px-4 py-3.5 border border-white/10"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101A35]"
                  style={{ color: step.color }}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <p
                  className={`font-semibold text-white ${
                    largeText ? 'text-[23px] leading-snug' : 'text-[22px] leading-snug'
                  }`}
                >
                  <span className="mr-1.5 font-extrabold text-[#FFD54A]">{step.num}</span>
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Actions (min 68px height, >=12px gap) */}
        <div className="flex flex-col gap-3 pt-2">
          {showStartButton && onStartGame && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartGame();
              }}
              className="flex min-h-[68px] w-full items-center justify-center rounded-2xl bg-[#FFD54A] px-6 text-[24px] font-extrabold text-[#101A35] shadow-lg transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-white"
            >
              바로 게임 시작
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[68px] w-full items-center justify-center rounded-2xl border-2 border-white/30 bg-[#1D2E5E] px-6 text-[23px] font-bold text-white transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#FFD54A]"
          >
            돌아가기
          </button>
        </div>
      </div>
    </div>
  );
};
