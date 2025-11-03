'use client';

import { useEffect, useState } from 'react';

import { ScrollIcon } from '../Icon/Icons';
import { RenderConditional } from '../RenderConditional';
import * as Styled from './styles';

export function FloatingActionButton() {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <RenderConditional conditional={isVisible}>
      <Styled.Container
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{ background: '#ffa500' }}
      >
        <ScrollIcon />
      </Styled.Container>
    </RenderConditional>
  );
}
