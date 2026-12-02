export type ScreenState = 'START' | 'PLAYING' | 'COMPLETE';

export type PlayPhase =
  | 'READY'
  | 'SHOWING'
  | 'INPUT'
  | 'CORRECT'
  | 'RETRY';

export interface QuestionConfig {
  questionNumber: number; // 1 to 10
  stage: 1 | 2 | 3;
  stageName: string;
  starCount: number;
  litDurationMs: number;
  gapDurationMs: number;
}

export interface GameStats {
  score: number;
  correctCount: number;
  firstTryCount: number;
  streak: number;
  bonusCount: number;
}

export const TOTAL_QUESTIONS = 10;

export const QUESTION_CONFIGS: QuestionConfig[] = [
  // 1단계: 별빛 초보자 (1~3번 문제, 별 2~3개, 충분한 시간)
  { questionNumber: 1, stage: 1, stageName: '별빛 초보자', starCount: 2, litDurationMs: 800, gapDurationMs: 360 },
  { questionNumber: 2, stage: 1, stageName: '별빛 초보자', starCount: 3, litDurationMs: 800, gapDurationMs: 360 },
  { questionNumber: 3, stage: 1, stageName: '별빛 초보자', starCount: 3, litDurationMs: 780, gapDurationMs: 340 },
  // 2단계: 별빛 도전자 (4~7번 문제, 별 3~4개, 간격 약간 감소)
  { questionNumber: 4, stage: 2, stageName: '별빛 도전자', starCount: 3, litDurationMs: 740, gapDurationMs: 300 },
  { questionNumber: 5, stage: 2, stageName: '별빛 도전자', starCount: 4, litDurationMs: 720, gapDurationMs: 280 },
  { questionNumber: 6, stage: 2, stageName: '별빛 도전자', starCount: 4, litDurationMs: 700, gapDurationMs: 270 },
  { questionNumber: 7, stage: 2, stageName: '별빛 도전자', starCount: 4, litDurationMs: 690, gapDurationMs: 260 },
  // 3단계: 별빛 고수 (8~10번 문제, 별 4~5개, 집중력 도전)
  { questionNumber: 8, stage: 3, stageName: '별빛 고수', starCount: 4, litDurationMs: 670, gapDurationMs: 250 },
  { questionNumber: 9, stage: 3, stageName: '별빛 고수', starCount: 5, litDurationMs: 660, gapDurationMs: 240 },
  { questionNumber: 10, stage: 3, stageName: '별빛 고수', starCount: 5, litDurationMs: 650, gapDurationMs: 240 },
];

export const CORRECT_MESSAGES = [
  '정답입니다! 기억력이 대단하세요!',
  '와! 정말 잘하셨어요!',
  '대단해요! 별빛을 정확하게 기억하셨네요!',
  '멋집니다! 집중력이 빛나네요!',
  '최고예요! 다음 문제도 도전해 볼까요?',
];

export const RETRY_MESSAGES = [
  '괜찮아요! 다시 한번 해볼까요?',
  '아쉬워요. 천천히 다시 기억해봐요!',
  '잘하고 있어요! 다시 도전해보세요!',
  '별빛을 다시 보여드릴게요!',
];

export const STAR_LABELS = [
  '왼쪽 위 별',
  '위쪽 가운데 별',
  '오른쪽 위 별',
  '왼쪽 가운데 별',
  '한가운데 별',
  '오른쪽 가운데 별',
  '왼쪽 아래 별',
  '아래쪽 가운데 별',
  '오른쪽 아래 별',
];

export function generateStarSequence(length: number, previousFirst?: number): number[] {
  const sequence: number[] = [];
  const used = new Set<number>();

  for (let i = 0; i < length; i++) {
    const candidates: number[] = [];
    for (let idx = 0; idx < 9; idx++) {
      // 연속으로 같은 별이 반복되지 않도록 제외
      if (i > 0 && idx === sequence[i - 1]) continue;
      // 첫 번째 별이 직전 문제의 첫 별과 겹치지 않게 다양성 확보
      if (i === 0 && previousFirst !== undefined && idx === previousFirst) continue;
      // 가급적 한 문제 안에서는 중복되지 않은 위치를 우선 선택 (9칸 중 최대 5개이므로 모두 다른 위치 가능)
      if (!used.has(idx)) {
        candidates.push(idx);
      }
    }

    const pool = candidates.length > 0
      ? candidates
      : Array.from({ length: 9 }, (_, idx) => idx).filter(
          (idx) => i === 0 || idx !== sequence[i - 1]
        );

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    sequence.push(chosen);
    used.add(chosen);
  }

  return sequence;
}

export function pickRandomMessage(list: string[]): string {
  return list[Math.floor(Math.random() * list.length)];
}
