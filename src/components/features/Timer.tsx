'use client';

import { useTimer } from '@/hooks';
import { formatTime } from '@/lib/utils';
import { PlayIcon, PauseIcon, RefreshIcon, TimerIcon } from '../ui/icons';

interface TimerProps {
  initialSeconds?: number;
  onTimeUp?: () => void;
}

export function Timer({ initialSeconds = 240, onTimeUp }: TimerProps) {
  const { seconds, isRunning, toggle, reset } = useTimer(initialSeconds);

  // Trigger onTimeUp callback when seconds reach 0
  if (seconds === 0 && onTimeUp) {
    onTimeUp();
  }

  return (
    <div className="flex items-center space-x-4 bg-surface-hover/50 px-4 py-2 rounded-xl border border-border">
      <div className="flex items-center space-x-2 text-foreground font-semibold">
        <TimerIcon className="h-5 w-5 text-primary" />
        <span className="tabular-nums font-mono text-lg">{formatTime(seconds)}</span>
      </div>
      <div className="flex items-center space-x-1.5 border-l border-border pl-3">
        <button
          onClick={toggle}
          className="p-1 rounded-lg text-muted hover:text-foreground hover:bg-border/20 transition-all"
          title={isRunning ? 'Pause' : 'Start'}
        >
          {isRunning ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
        </button>
        <button
          onClick={reset}
          className="p-1 rounded-lg text-muted hover:text-foreground hover:bg-border/20 transition-all"
          title="Zurücksetzen"
        >
          <RefreshIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
