import { useCallback, useEffect, useRef, useState } from 'react';

const TARGET_VOLUME = 0.42;

/**
 * Manages the local romantic track (/audio/finding-her.mp3 by default, falling back to
 * /audio/midnight-wish.wav if not yet added) with smooth fade-in/out and a gentle Web Audio
 * chord pad fallback. Always starts from 0:00 on page refresh.
 */
export function useAmbientAudio(
  primarySrc = '/audio/finding-her.mp3',
  fallbackSrc = '/audio/midnight-wish.wav'
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const hasStartedOnceRef = useRef(false);
  const webAudioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    oscillators: OscillatorNode[];
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMutedByUser, setIsMutedByUser] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const [trackTitle, setTrackTitle] = useState('Finding Her');

  const clearFade = () => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  useEffect(() => {
    hasStartedOnceRef.current = false;
    setTrackTitle('Finding Her');
    const audio = new Audio(primarySrc);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.currentTime = 0;
    audioRef.current = audio;

    let switchedToFallback = false;
    const handleError = () => {
      if (!switchedToFallback && fallbackSrc) {
        switchedToFallback = true;
        setTrackTitle('Midnight Wish');
        audio.src = fallbackSrc;
        audio.currentTime = 0;
        audio.load();
      }
    };
    audio.addEventListener('error', handleError);

    return () => {
      clearFade();
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      if (webAudioRef.current) {
        webAudioRef.current.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // ignore already stopped
          }
        });
        webAudioRef.current.ctx.close().catch(() => {});
        webAudioRef.current = null;
      }
    };
  }, [primarySrc, fallbackSrc]);

  const fadeVolume = useCallback((to: number, onComplete?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();
    const steps = 20;
    const start = audio.volume;
    const delta = (to - start) / steps;
    let currentStep = 0;

    fadeTimerRef.current = window.setInterval(() => {
      currentStep += 1;
      const next = Math.max(0, Math.min(1, start + delta * currentStep));
      audio.volume = next;
      if (currentStep >= steps) {
        clearFade();
        audio.volume = to;
        onComplete?.();
      }
    }, 35);
  }, []);

  const startWebAudioFallback = useCallback(async () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      if (webAudioRef.current) {
        await webAudioRef.current.ctx.resume();
        webAudioRef.current.gain.gain.linearRampToValueAtTime(
          0.08,
          webAudioRef.current.ctx.currentTime + 0.8
        );
        setUsingFallback(true);
        setIsPlaying(true);
        return true;
      }

      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1.2);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 680;
      filter.connect(gain);
      gain.connect(ctx.destination);

      // Soft Fmaj7 dream chord
      const freqs = [174.61, 220.0, 261.63, 329.63];
      const oscillators = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        const oscGain = ctx.createGain();
        oscGain.gain.value = idx === 0 ? 0.35 : 0.18;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      webAudioRef.current = { ctx, gain, oscillators };
      setUsingFallback(true);
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (!hasStartedOnceRef.current) {
        audio.currentTime = 0;
        hasStartedOnceRef.current = true;
      }
      await audio.play();
      setUsingFallback(false);
      setIsPlaying(true);
      fadeVolume(TARGET_VOLUME);
    } catch {
      await startWebAudioFallback();
    }
  }, [fadeVolume, startWebAudioFallback]);

  const pause = useCallback(() => {
    if (usingFallback && webAudioRef.current) {
      const { ctx, gain } = webAudioRef.current;
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      setIsPlaying(false);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    fadeVolume(0, () => {
      audio.pause();
    });
    setIsPlaying(false);
  }, [fadeVolume, usingFallback]);

  const toggle = useCallback(async () => {
    if (isPlaying) {
      setIsMutedByUser(true);
      pause();
    } else {
      setIsMutedByUser(false);
      await play();
    }
  }, [isPlaying, pause, play]);

  const startFromGesture = useCallback(async () => {
    if (isMutedByUser || isPlaying) return;
    await play();
  }, [isMutedByUser, isPlaying, play]);

  return { isPlaying, toggle, startFromGesture, usingFallback, trackTitle };
}
