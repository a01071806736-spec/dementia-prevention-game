const STORAGE_KEYS = {
  BEST_SCORE: 'starlight_memory_best_score_v1',
  SOUND_ENABLED: 'starlight_memory_sound_v1',
  LARGE_TEXT: 'starlight_memory_large_text_v1',
};

export function loadBestScore(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BEST_SCORE);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(score: number): number {
  const prev = loadBestScore();
  const next = Math.max(prev, score);
  try {
    localStorage.setItem(STORAGE_KEYS.BEST_SCORE, String(next));
  } catch {
    // Ignore storage failures in private browsing
  }
  return next;
}

export function loadSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, String(enabled));
  } catch {
    // Ignore
  }
}

export function loadLargeText(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LARGE_TEXT);
    return raw === 'true';
  } catch {
    return false;
  }
}

export function saveLargeText(largeText: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LARGE_TEXT, String(largeText));
  } catch {
    // Ignore
  }
}
