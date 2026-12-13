import { useEffect, useState } from 'react';

export function useTypewriter(text, speed = 45, delay = 0) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (motionPreference.matches || !text.length) {
      setDisplayed(text);
      setDone(true);
      return;
    }

    setDisplayed('');
    setDone(false);

    let interval;
    const timeout = setTimeout(() => {
      let index = 0;

      interval = setInterval(() => {
        index++;

        setDisplayed(text.slice(0, index));

        if (index >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, delay);

    function stopAnimation() {
      clearTimeout(timeout);
      clearInterval(interval);
    }

    function handleMotionChange({ matches }) {
      if (matches) {
        stopAnimation();
        setDisplayed(text);
        setDone(true);
      }
    }

    motionPreference.addEventListener('change', handleMotionChange);

    return () => {
      stopAnimation();
      motionPreference.removeEventListener('change', handleMotionChange);
    };
  }, [text, speed, delay]);

  return { displayed, done };
}
