let audio: HTMLAudioElement | null = null;

export function playCry(url: string, volume = 0.5): void {
  if (typeof window === 'undefined') return;
  if (!audio) audio = new Audio();
  audio.pause();
  audio.src = url;
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch(() => {
    /* user-gesture-required errors silently swallowed */
  });
}

export function stopCry(): void {
  audio?.pause();
}
