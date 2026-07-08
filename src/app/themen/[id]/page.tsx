'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { themes } from '@/data/themes';
import { vocabulary } from '@/data/vocabulary';
import { QuizMode } from '@/components/features/QuizMode';
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  BrainIcon,
  InfoIcon,
} from '@/components/ui/icons';
import { cn, categoryLabels, categoryColors } from '@/lib/utils';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ThemeDetail({ params }: PageProps) {
  const router = useRouter();
  
  // Unwrap parameters
  const unwrappedParams = React.use(params);
  const themeIdStr = unwrappedParams.id;
  const themeId = parseInt(themeIdStr, 10);
  
  const theme = themes.find((t) => t.id === themeId);

  const {
    themesLearned,
    markThemeLearned,
    addReviewItem,
    showTranslations,
    setLastActivity,
  } = useAppStore();

  const [activeTab, setActiveTab] = React.useState<'arguments' | 'vocabulary' | 'quiz'>('arguments');

  React.useEffect(() => {
    if (theme) {
      setLastActivity({
        type: `Thema ${theme.id}: ${theme.titleDe}`,
        id: theme.id.toString(),
        route: `/themen/${theme.id}`,
      });
    }
  }, [theme]);

  if (!theme) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h1 className="text-xl font-bold">Thema nicht gefunden</h1>
        <Link href="/themen" className="text-primary hover:underline mt-4 inline-block">
          Zurück zur Liste
        </Link>
      </div>
    );
  }

  const isLearned = themesLearned.includes(theme.id.toString());

  // Filter related vocabulary (vocabulary matching the theme's category)
  // Or vocab category maps
  const getVocabCategoryFromTheme = (category: string) => {
    switch (category) {
      case 'ernaehrung': return 'ernaehrung-gesundheit';
      case 'technologie': return 'technologie-medien';
      case 'umwelt': return 'umwelt-gesellschaft';
      case 'bildung': return 'bildung-beruf';
      case 'familie': return 'familie-soziales';
      case 'sport': return 'sport-freizeit';
      case 'kleidung': return 'kleidung-mode';
      default: return null;
    }
  };

  const matchedVocabCategory = getVocabCategoryFromTheme(theme.category);
  const relatedVocab = vocabulary.filter((v) => v.category === matchedVocabCategory);

  const handleMarkLearned = () => {
    markThemeLearned(theme.id.toString());
  };

  const handleAddToReview = () => {
    addReviewItem({
      id: `theme_${theme.id}`,
      type: 'theme',
      itemId: theme.id.toString(),
    });
    alert('Thema wurde zu deiner Spaced-Repetition-Warteschlange hinzugefügt!');
  };

  const pros = theme.arguments.filter((a) => a.type === 'pro');
  const cons = theme.arguments.filter((a) => a.type === 'contra');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      {/* Back button */}
      <Link
        href="/themen"
        className="flex items-center space-x-1.5 text-muted hover:text-foreground text-xs md:text-sm font-semibold mb-6 transition-all"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        <span>Zurück zu allen Themen</span>
      </Link>

      {/* Title block */}
      <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-muted mb-2">
            <span className="font-semibold px-2 py-0.5 bg-border/20 rounded">
              Thema {theme.id}
            </span>
            <span className={cn('px-2 py-0.5 rounded-full font-medium', categoryColors[theme.category] || 'bg-border/20 text-muted')}>
              {categoryLabels[theme.category] || theme.category}
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight leading-tight">
            {theme.titleDe}
          </h1>
          {showTranslations && theme.titleId && (
            <p className="text-sm md:text-base text-muted mt-1 leading-snug">
              {theme.titleId}
            </p>
          )}
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          <button
            onClick={handleMarkLearned}
            className={cn(
              'flex-1 md:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl border transition-all shadow-sm',
              isLearned
                ? 'bg-primary/10 text-primary border-primary/20'
                : 'bg-primary hover:bg-primary-hover text-white border-primary'
            )}
          >
            <CheckCircleIcon className="h-4.5 w-4.5" />
            <span>{isLearned ? 'Gelernt' : 'Als gelernt markieren'}</span>
          </button>
          <button
            onClick={handleAddToReview}
            className="flex-1 md:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl border border-border bg-surface hover:bg-surface-hover transition-all shadow-sm"
          >
            <BrainIcon className="h-4.5 w-4.5 text-primary" />
            <span>Wiederholen</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border/10 mb-8 space-x-6 text-sm font-medium">
        <button
          onClick={() => setActiveTab('arguments')}
          className={cn(
            'pb-3 border-b-2 transition-all font-semibold',
            activeTab === 'arguments'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-foreground'
          )}
        >
          Argumente (Pro / Contra)
        </button>
        {relatedVocab.length > 0 && (
          <button
            onClick={() => setActiveTab('vocabulary')}
            className={cn(
              'pb-3 border-b-2 transition-all font-semibold',
              activeTab === 'vocabulary'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-foreground'
            )}
          >
            Relevanter Wortschatz ({relatedVocab.length})
          </button>
        )}
        <button
          onClick={() => setActiveTab('quiz')}
          className={cn(
            'pb-3 border-b-2 transition-all font-semibold',
            activeTab === 'quiz'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-foreground'
          )}
        >
          Quiz-Modus
        </button>
      </div>

      {/* Tab contents */}
      {activeTab === 'arguments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vorteile */}
          <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-600 flex items-center mb-4 border-b border-border/10 pb-3">
              <CheckCircleIcon className="h-4 w-4 mr-1.5 text-emerald-600" /> Vorteile (Pro)
            </h3>
            {pros.length > 0 ? (
              <div className="space-y-4">
                {pros.map((arg, idx) => (
                  <div key={idx} className="border-b border-border/10 pb-3 last:border-b-0 last:pb-0">
                    <p className="text-foreground font-medium text-sm leading-relaxed">{arg.de}</p>
                    {showTranslations && arg.id && (
                      <p className="text-xs text-muted mt-1 leading-relaxed italic">{arg.id}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-xs">Keine Vorteile gelistet.</p>
            )}
          </div>

          {/* Nachteile */}
          <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 flex items-center mb-4 border-b border-border/10 pb-3">
              <XCircleIcon className="h-4 w-4 mr-1.5 text-red-600" /> Nachteile (Contra)
            </h3>
            {cons.length > 0 ? (
              <div className="space-y-4">
                {cons.map((arg, idx) => (
                  <div key={idx} className="border-b border-border/10 pb-3 last:border-b-0 last:pb-0">
                    <p className="text-foreground font-medium text-sm leading-relaxed">{arg.de}</p>
                    {showTranslations && arg.id && (
                      <p className="text-xs text-muted mt-1 leading-relaxed italic">{arg.id}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-xs">Keine Nachteile gelistet.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'vocabulary' && (
        <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
          <table className="min-w-full divide-y divide-border/10">
            <thead className="bg-surface-hover/30 text-xs font-semibold text-muted tracking-wider text-left uppercase">
              <tr>
                <th scope="col" className="px-6 py-3">Deutsch</th>
                <th scope="col" className="px-6 py-3">Indonesisch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/10 text-sm">
              {relatedVocab.map((v, idx) => (
                <tr key={idx} className="hover:bg-surface-hover/20">
                  <td className="px-6 py-4 font-semibold text-foreground">
                    {v.article && (
                      <span className={cn(
                        'mr-2 font-mono text-xs uppercase px-1 py-0.5 rounded border',
                        v.article === 'der' && 'text-der bg-der/5 border-der/10',
                        v.article === 'die' && 'text-die bg-die/5 border-die/10',
                        v.article === 'das' && 'text-das bg-das/5 border-das/10'
                      )}>
                        {v.article}
                      </span>
                    )}
                    {v.de}
                  </td>
                  <td className="px-6 py-4 text-muted">
                    {v.id}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'quiz' && (
        <QuizMode theme={theme} />
      )}
    </div>
  );
}
