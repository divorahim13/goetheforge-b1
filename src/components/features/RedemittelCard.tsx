'use client';

import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';
import { CheckCircleIcon, VolumeIcon } from '../ui/icons';

interface RedemittelCardProps {
  de: string;
  idTranslation: string;
  id: string;
  isMastered?: boolean;
  onToggleMastered?: () => void;
}

export function RedemittelCard({
  de,
  idTranslation,
  id,
  isMastered = false,
  onToggleMastered,
}: RedemittelCardProps) {
  const showTranslations = useAppStore((s) => s.showTranslations);

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      className={cn(
        'p-4 bg-surface border border-border rounded-xl transition-all shadow-sm flex justify-between items-start hover:border-primary/30 group',
        isMastered && 'border-primary/20 bg-primary/5'
      )}
    >
      <div className="flex-1 pr-4">
        <p className="font-medium text-foreground leading-relaxed text-sm md:text-base">
          {de}
        </p>
        {showTranslations && (
          <p className="text-xs md:text-sm text-muted mt-1 leading-relaxed italic border-t border-border/10 pt-1">
            {idTranslation}
          </p>
        )}
      </div>
      <div className="flex items-center space-x-2 flex-shrink-0">
        <button
          onClick={() => speak(de)}
          title="Aussprache anhören"
          className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-border/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <VolumeIcon className="h-4 w-4" />
        </button>
        {onToggleMastered && (
          <button
            onClick={onToggleMastered}
            className={cn(
              'p-1.5 rounded-lg border transition-all',
              isMastered
                ? 'bg-primary text-white border-primary'
                : 'border-border text-muted hover:text-primary hover:border-primary/30'
            )}
            title={isMastered ? 'Als ungelernt markieren' : 'Als gelernt markieren'}
          >
            <CheckCircleIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
