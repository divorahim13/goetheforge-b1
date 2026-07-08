import { Article } from '@/data/types';
import { cn, getArticleBgColor, getArticleColor } from '@/lib/utils';

interface ArticleBadgeProps {
  article: Article;
  className?: string;
}

export function ArticleBadge({ article, className }: ArticleBadgeProps) {
  return (
    <span
      className={cn(
        'px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider border',
        article === 'der' && 'bg-der/10 text-der border-der/20',
        article === 'die' && 'bg-die/10 text-die border-die/20',
        article === 'das' && 'bg-das/10 text-das border-das/20',
        className
      )}
    >
      {article}
    </span>
  );
}
