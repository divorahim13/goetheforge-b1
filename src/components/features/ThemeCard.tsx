'use client';

import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { cn, categoryLabels, categoryColors } from '@/lib/utils';
import { CheckCircleIcon } from '../ui/icons';

interface ThemeCardProps {
  id: number;
  titleDe: string;
  titleId: string;
  category: string;
  isLearned?: boolean;
}

export function ThemeCard({
  id,
  titleDe,
  titleId,
  category,
  isLearned = false,
}: ThemeCardProps) {
  const showTranslations = useAppStore((s) => s.showTranslations);

  return (
    <Link href={`/themen/${id}`} className="block">
      <div
        className={cn(
          'p-5 bg-surface border border-border rounded-xl transition-all shadow-sm hover-lift relative overflow-hidden flex flex-col justify-between h-full min-h-[140px]',
          isLearned && 'border-primary/20 bg-primary/5'
        )}
      >
        {isLearned && (
          <div className="absolute top-2 right-2 text-primary">
            <CheckCircleIcon className="h-5 w-5" />
          </div>
        )}
        <div>
          <div className="flex items-center space-x-2 text-xs text-muted mb-2">
            <span className="font-semibold px-2 py-0.5 bg-border/20 rounded">
              Thema {id}
            </span>
            <span className={cn('px-2 py-0.5 rounded-full font-medium', categoryColors[category] || 'bg-border/20 text-muted')}>
              {categoryLabels[category] || category}
            </span>
          </div>
          <h3 className="font-semibold text-foreground text-base leading-snug">
            {titleDe}
          </h3>
          {showTranslations && titleId && (
            <p className="text-sm text-muted mt-1 leading-snug line-clamp-2">
              {titleId}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
