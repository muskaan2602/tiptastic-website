import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './FadeIn.css';

/**
 * Wraps children in a scroll-triggered animation.
 * direction: 'up' | 'down' | 'left' | 'right'
 * delay: CSS delay string e.g. '0.1s'
 */
export default function FadeIn({ children, direction = 'up', delay = '0s', className = '' }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`fadein fadein-${direction} ${visible ? 'fadein-visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? delay : '0s' }}
    >
      {children}
    </div>
  );
}
