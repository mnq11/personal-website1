import { useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import type { SceneStatus } from '../../scene/BackgroundScene';
import styles from './Cinema.module.css';

const OPENED_KEY = 'cinema-opened';

function hasOpened(): boolean {
  try {
    return window.sessionStorage.getItem(OPENED_KEY) === '1';
  } catch {
    return false;
  }
}

function markOpened() {
  try {
    window.sessionStorage.setItem(OPENED_KEY, '1');
  } catch {
    /* private mode: the opening may play again, which is harmless */
  }
}

interface CinemaProps {
  sceneStatus: SceneStatus;
}

/**
 * The film layer over the page: a letterboxed opening that lifts once per visit and a light grade
 * (vignette, a hint of grain). It never takes focus or clicks, and the opening is skipped for visitors
 * who prefer reduced motion.
 */
export function Cinema({ sceneStatus }: CinemaProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [opening, setOpening] = useState(() => !hasOpened());

  const playing = opening && !reducedMotion && sceneStatus === 'ready';

  return (
    <div className={styles.cinema} aria-hidden="true">
      <div className={styles.grade} />
      <div className={styles.grain} />

      {opening && !reducedMotion ? (
        <>
          <div
            className={`${styles.bar} ${styles.top} ${playing ? styles.lift : ''}`}
            onAnimationEnd={() => {
              markOpened();
              setOpening(false);
            }}
          />
          <div className={`${styles.bar} ${styles.bottom} ${playing ? styles.lift : ''}`} />
        </>
      ) : null}
    </div>
  );
}
