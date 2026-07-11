import { useEffect } from 'react';
import Scene from './scene/Scene';
import Surface from './surface/Surface';
import SecretModal from './ui/SecretModal';
import AchievementToast from './ui/AchievementToast';
import { startClock } from './systems/timeOfDay';

export default function App() {
  useEffect(() => startClock(), []);

  return (
    <>
      <Scene />
      <Surface />
      <SecretModal />
      <AchievementToast />
    </>
  );
}
