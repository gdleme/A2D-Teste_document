import { useEffect, useState } from 'react';

export function useDivSize(ref) {
  const [divSize, setDivSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (ref?.current) {
        const { width, height } = ref.current.getBoundingClientRect();
        setDivSize({ width, height });
      }
    };

    window.addEventListener('resize', updateSize);
    updateSize();
    return () => {
      window.removeEventListener('resize', updateSize);
    };
  }, [ref]);

  return divSize;
}
