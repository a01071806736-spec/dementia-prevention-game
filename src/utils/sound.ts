// Web Audio API Synthesizer for Senior-Friendly Gentle Sound Effects

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public unlock(): void {
    this.getContext();
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    volume = 0.16,
    type: OscillatorType = 'sine'
  ): void {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  // 별이 반짝이거나 터치될 때 맑은 오음계 톤
  public playStarTone(starIndex: number): void {
    // Warm C major pentatonic notes across 9 stars
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 587.33, 659.25, 783.99];
    const freq = notes[starIndex % notes.length];
    this.playTone(freq, 0, 0.28, 0.16, 'sine');
    this.playTone(freq * 2, 0.01, 0.16, 0.04, 'triangle');
  }

  // 일반 버튼 클릭 효과음
  public playButtonClick(): void {
    this.playTone(440, 0, 0.09, 0.08, 'sine');
  }

  // 1. 정답 효과음: 밝고 경쾌한 3개의 상승하는 음
  public playCorrect(): void {
    this.playTone(523.25, 0, 0.22, 0.16, 'triangle'); // C5
    this.playTone(659.25, 0.11, 0.22, 0.16, 'triangle'); // E5
    this.playTone(783.99, 0.22, 0.38, 0.18, 'sine'); // G5
  }

  // 2. 오답 효과음: 부드럽고 짧은 격려음 (불쾌한 경고음 금지)
  public playGentleRetry(): void {
    this.playTone(392.0, 0, 0.22, 0.12, 'sine'); // G4
    this.playTone(329.63, 0.14, 0.3, 0.11, 'sine'); // E4
  }

  // 3. 단계 통과 효과음: 밝고 신나는 축하 멜로디
  public playStageClear(): void {
    const melody = [
      { freq: 523.25, time: 0, dur: 0.18 },
      { freq: 659.25, time: 0.11, dur: 0.18 },
      { freq: 783.99, time: 0.22, dur: 0.18 },
      { freq: 1046.5, time: 0.34, dur: 0.45 },
    ];
    for (const note of melody) {
      this.playTone(note.freq, note.time, note.dur, 0.16, 'triangle');
    }
  }

  // 4. 게임 완료 효과음: 특별하고 기분 좋은 축하 멜로디
  public playGameComplete(): void {
    const fanfare = [
      { freq: 523.25, time: 0, dur: 0.18 },
      { freq: 659.25, time: 0.12, dur: 0.18 },
      { freq: 783.99, time: 0.24, dur: 0.18 },
      { freq: 1046.5, time: 0.38, dur: 0.26 },
      { freq: 880.0, time: 0.58, dur: 0.18 },
      { freq: 1046.5, time: 0.74, dur: 0.6 },
    ];
    for (const note of fanfare) {
      this.playTone(note.freq, note.time, note.dur, 0.17, 'triangle');
    }
    // Warm harmonic fifth
    this.playTone(783.99, 0.74, 0.6, 0.08, 'sine');
  }
}

export const soundEngine = new SoundEngine();
