import React, { useRef } from 'react';
import { sound } from '../../utils/sound';

interface ScrubbableNumberProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (val: number) => void;
  format?: (val: number) => string;
}

export const ScrubbableNumber: React.FC<ScrubbableNumberProps> = ({
  value,
  min = 1,
  max = 12,
  step = 1,
  onChange,
  format = (v) => String(v),
}) => {
  const startXRef = useRef<number | null>(null);
  const startValRef = useRef<number>(value);

  const handleMouseDown = (e: React.MouseEvent) => {
    startXRef.current = e.clientX;
    startValRef.current = value;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (startXRef.current === null) return;
      const deltaX = moveEvent.clientX - startXRef.current;
      const stepsMoved = Math.round(deltaX / 12);
      const nextRaw = startValRef.current + stepsMoved * step;
      const nextClamped = Math.max(min, Math.min(max, nextRaw));

      if (nextClamped !== value) {
        sound.playClick(300 + nextClamped * 35);
        onChange(nextClamped);
      }
    };

    const handleMouseUp = () => {
      startXRef.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <span
      role="slider"
      tabIndex={0}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      onMouseDown={handleMouseDown}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          const next = Math.min(max, value + step);
          sound.playClick(300 + next * 35);
          onChange(next);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = Math.max(min, value - step);
          sound.playClick(300 + next * 35);
          onChange(next);
        }
      }}
      className="scrubbable-val inline-block"
      title="Click and drag horizontally to scrub value"
    >
      {format(value)}
    </span>
  );
};
