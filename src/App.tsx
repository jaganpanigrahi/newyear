import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { AmbientSky } from './components/AmbientSky';
import { ChapterNav } from './components/ChapterNav';
import { DateInvitation } from './components/DateInvitation';
import { HeroWelcome } from './components/HeroWelcome';
import { LoveLetter } from './components/LoveLetter';
import { MiniGames } from './components/MiniGames';
import { MusicPlayer } from './components/MusicPlayer';
import { NewYearCelebration } from './components/NewYearCelebration';
import { OurLittleWorld } from './components/OurLittleWorld';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import type { DateResponse, SurpriseStorageState } from './types';
import { defaultStorageState, loadSurpriseState, saveSurpriseState } from './utils/storage';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [boostRomance, setBoostRomance] = useState(false);
  const [dateUnlocked, setDateUnlocked] = useState(false);
  const [progress, setProgress] = useState<SurpriseStorageState>(() => loadSurpriseState());

  const { isPlaying, toggle, startFromGesture, trackTitle } = useAmbientAudio(
    '/audio/finding-her.mp3',
    '/audio/midnight-wish.wav'
  );

  useEffect(() => {
    saveSurpriseState(progress);
  }, [progress]);

  const updateProgress = useCallback((patch: Partial<SurpriseStorageState>) => {
    setProgress((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetGames = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      quizBestScore: defaultStorageState.quizBestScore,
      quizCompleted: false,
      heartsBestScore: 0,
      heartsCompleted: false,
      openedGifts: [],
      giftsCompleted: false,
    }));
  }, []);

  const handleEnter = useCallback(() => {
    setHasEntered(true);
    void startFromGesture();
    window.setTimeout(() => {
      document.getElementById('little-world')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 360);
  }, [startFromGesture]);

  const handleDateResponse = useCallback(
    (resp: DateResponse) => {
      updateProgress({
        dateResponse: resp,
        selectedDateVibe: resp === null ? null : progress.selectedDateVibe,
      });
    },
    [progress.selectedDateVibe, updateProgress]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip text-[#FDF8FC]">
        {/* Persistent animated midnight starlight & drifting rose petals */}
        <AmbientSky boostRomance={boostRomance} />

        {/* Subtle tactile film grain veil */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[1] opacity-40"
        />

        {/* Persistent frosted-glass audio toggle */}
        <MusicPlayer isPlaying={isPlaying} trackTitle={trackTitle} onToggle={() => void toggle()} />

        {/* Floating chapter navigation rail (desktop) / shimmer progress bar (mobile) */}
        <ChapterNav visible={hasEntered} />

        <main className="relative z-10">
          <HeroWelcome hasEntered={hasEntered} onEnter={handleEnter} />
          <OurLittleWorld />
          <MiniGames
            progress={progress}
            onUpdateProgress={updateProgress}
            onResetGames={resetGames}
          />
          <LoveLetter />
          <DateInvitation
            isUnlocked={dateUnlocked}
            onUnlock={() => setDateUnlocked(true)}
            response={progress.dateResponse}
            selectedVibe={progress.selectedDateVibe}
            onRespond={handleDateResponse}
            onSelectVibe={(vibeId) => updateProgress({ selectedDateVibe: vibeId })}
            onInViewChange={setBoostRomance}
          />
          <NewYearCelebration />
        </main>
      </div>
    </MotionConfig>
  );
}
