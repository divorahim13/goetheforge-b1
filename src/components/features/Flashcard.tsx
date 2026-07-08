'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface FlashcardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  isFlipped?: boolean;
  onFlip?: () => void;
  className?: string;
}

export function Flashcard({
  front,
  back,
  isFlipped = false,
  onFlip,
  className,
}: FlashcardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);

  const activeFlipped = onFlip ? isFlipped : internalFlipped;
  const handleFlip = () => {
    if (onFlip) {
      onFlip();
    } else {
      setInternalFlipped((f) => !f);
    }
  };

  return (
    <div
      onClick={handleFlip}
      className={cn(
        'flip-card w-full max-w-lg aspect-[5/3] cursor-pointer relative',
        className
      )}
    >
      <div
        className={cn(
          'flip-card-inner w-full h-full relative rounded-2xl border border-border shadow-md bg-surface text-card-foreground',
          activeFlipped && 'flipped'
        )}
      >
        {/* Front */}
        <div className="flip-card-front absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none rounded-2xl bg-surface">
          <div className="flex-1 flex items-center justify-center">
            {front}
          </div>
          <span className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-muted font-medium">
            Klicken zum Umdrehen
          </span>
        </div>

        {/* Back */}
        <div className="flip-card-back absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none rounded-2xl bg-surface-hover">
          <div className="flex-1 flex items-center justify-center">
            {back}
          </div>
          <span className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-muted font-medium">
            Klicken zum Umdrehen
          </span>
        </div>
      </div>
    </div>
  );
}
