'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { vocabulary } from '@/data/vocabulary';
import { ArticleBadge } from '@/components/features/ArticleBadge';
import { Flashcard } from '@/components/features/Flashcard';
import { SearchBar } from '@/components/features/SearchBar';
import {
  ListIcon,
  FlashcardIcon,
  FilterIcon,
  CheckCircleIcon,
  RefreshIcon
} from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function WortschatzTrainer() {
  const { vocabMastered, markVocabMastered, showTranslations } = useAppStore();
  const [mode, setMode] = useState<'list' | 'flashcard'>('list');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  
  // Flashcard specific state
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const categories = [
    'all',
    'ernaehrung-gesundheit',
    'technologie-medien',
    'umwelt-gesellschaft',
    'bildung-beruf',
    'familie-soziales',
    'sport-freizeit',
    'kleidung-mode',
  ];

  const categoryLabels: Record<string, string> = {
    'all': 'Alle',
    'ernaehrung-gesundheit': 'Ernährung & Gesundheit',
    'technologie-medien': 'Technologie & Medien',
    'umwelt-gesellschaft': 'Umwelt & Gesellschaft',
    'bildung-beruf': 'Bildung & Beruf',
    'familie-soziales': 'Familie & Soziales',
    'sport-freizeit': 'Sport & Freizeit',
    'kleidung-mode': 'Kleidung & Mode',
  };

  const filteredVocab = vocabulary.filter((v) => {
    const matchesSearch =
      v.de.toLowerCase().includes(search.toLowerCase()) ||
      v.id.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || v.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const currentVocab = filteredVocab[flashcardIdx];

  const handleNext = () => {
    if (flashcardIdx < filteredVocab.length - 1) {
      setFlashcardIdx((i) => i + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (flashcardIdx > 0) {
      setFlashcardIdx((i) => i - 1);
      setIsFlipped(false);
    }
  };

  const handleToggleMastered = (de: string) => {
    markVocabMastered(de);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
            Wortschatz-Trainer ({filteredVocab.length})
          </h1>
          <p className="text-muted text-xs md:text-sm mt-0.5">
            Lerne den thematischen B1 Wortschatz mit Artikelfarbcodierung.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex bg-surface border border-border p-1 rounded-xl shadow-sm self-start md:self-auto">
          <button
            onClick={() => setMode('list')}
            className={cn(
              'flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
              mode === 'list' ? 'bg-primary text-white' : 'text-muted hover:text-foreground'
            )}
          >
            <ListIcon className="h-4 w-4" />
            <span>Listenansicht</span>
          </button>
          <button
            onClick={() => {
              setMode('flashcard');
              setFlashcardIdx(0);
              setIsFlipped(false);
            }}
            className={cn(
              'flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
              mode === 'flashcard' ? 'bg-primary text-white' : 'text-muted hover:text-foreground'
            )}
          >
            <FlashcardIcon className="h-4 w-4" />
            <span>Karteikarten</span>
          </button>
        </div>
      </div>

      {/* Legend & Search */}
      <div className="bg-surface border border-border p-5 rounded-2xl shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Article color legend */}
        <div className="flex items-center space-x-4">
          <span className="text-xs font-bold text-muted uppercase tracking-wider">Artikel:</span>
          <div className="flex items-center space-x-3 text-xs font-semibold">
            <span className="flex items-center">
              <span className="w-3 h-3 bg-der/10 border border-der/20 rounded mr-1.5 block"></span>
              <span className="text-der">der (maskulin)</span>
            </span>
            <span className="flex items-center">
              <span className="w-3 h-3 bg-die/10 border border-die/20 rounded mr-1.5 block"></span>
              <span className="text-die">die (feminin)</span>
            </span>
            <span className="flex items-center">
              <span className="w-3 h-3 bg-das/10 border border-das/20 rounded mr-1.5 block"></span>
              <span className="text-das">das (neutrum)</span>
            </span>
          </div>
        </div>

        <SearchBar value={search} onChange={setSearch} placeholder="Nach Vokabel suchen..." />
      </div>

      {/* Categories scroll area - Wrapped to prevent cut-off elements on desktop/mobile */}
      <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-border/10 pb-4">
        <div className="flex items-center space-x-1.5 text-muted text-xs font-semibold mr-2">
          <FilterIcon className="h-4 w-4" />
          <span>Themenbereich:</span>
        </div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setFlashcardIdx(0);
            }}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-semibold border transition-all',
              selectedCategory === cat
                ? 'bg-primary text-white border-primary'
                : 'bg-surface text-foreground border-border hover:border-primary/20'
            )}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Mode Render */}
      <AnimatePresence mode="wait">
        {mode === 'list' ? (
          /* List mode: 2-column table Deutsch | Indonesia */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm"
          >
            <table className="min-w-full divide-y divide-border/10">
              <thead className="bg-surface-hover/30 text-xs font-semibold text-muted tracking-wider text-left uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3">Deutsch</th>
                  <th scope="col" className="px-6 py-3">Indonesisch</th>
                  <th scope="col" className="px-6 py-3 w-28 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 text-sm">
                {filteredVocab.length > 0 ? (
                  filteredVocab.map((v, idx) => {
                    const mastered = vocabMastered.includes(v.de);
                    return (
                      <tr key={idx} className="hover:bg-surface-hover/20 transition-all group">
                        <td className="px-6 py-4 font-semibold text-foreground">
                          {v.article && (
                            <span className={cn(
                              'mr-2 font-mono text-[10px] uppercase px-1.5 py-0.5 rounded border font-bold',
                              v.article === 'der' && 'text-der bg-der/5 border-der/10',
                              v.article === 'die' && 'text-die bg-die/5 border-die/10',
                              v.article === 'das' && 'text-das bg-das/5 border-das/10'
                            )}>
                              {v.article}
                            </span>
                          )}
                          <span className={cn(
                            v.article === 'der' && 'text-der',
                            v.article === 'die' && 'text-die',
                            v.article === 'das' && 'text-das'
                          )}>
                            {v.de}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted">
                          {v.id}
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end items-center">
                          <button
                            onClick={() => handleToggleMastered(v.de)}
                            className={cn(
                              'p-1.5 rounded-lg border transition-all',
                              mastered
                                ? 'bg-primary text-white border-primary'
                                : 'border-border text-muted hover:text-primary hover:border-primary/20'
                            )}
                          >
                            <CheckCircleIcon className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={3} className="px-6 py-12 text-center text-muted">
                      Keine Vokabeln gefunden.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </motion.div>
        ) : (
          /* Flashcard mode */
          <motion.div
            key="flashcard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center justify-center py-6 w-full"
          >
            {currentVocab ? (
              <>
                <div className="w-full max-w-lg aspect-[5/3] relative overflow-hidden mb-8 rounded-2xl shadow-md border border-border">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={flashcardIdx}
                      initial={{ opacity: 0, x: 45 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -45 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 25 }}
                      className="absolute inset-0"
                    >
                      <Flashcard
                        front={
                          <div className="flex flex-col items-center justify-center p-6">
                            <span className={cn(
                              'text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-4 border',
                              currentVocab.article === 'der' && 'text-der bg-der/10 border-der/20',
                              currentVocab.article === 'die' && 'text-die bg-die/10 border-die/20',
                              currentVocab.article === 'das' && 'text-das bg-das/10 border-das/20',
                              !currentVocab.article && 'text-primary bg-primary/10 border-primary/20'
                            )}>
                              {currentVocab.article || 'Vokabel'}
                            </span>
                            <p className={cn(
                              'text-xl md:text-2xl font-extrabold max-w-md leading-normal tracking-tight',
                              currentVocab.article === 'der' && 'text-der',
                              currentVocab.article === 'die' && 'text-die',
                              currentVocab.article === 'das' && 'text-das'
                            )}>
                              {currentVocab.de}
                            </p>
                          </div>
                        }
                        back={
                          <div className="flex flex-col items-center justify-center p-6">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-0.5 rounded-full mb-4">
                              Indonesisch
                            </span>
                            <p className="text-lg md:text-xl text-foreground max-w-md font-bold leading-normal">
                              {currentVocab.id}
                            </p>
                          </div>
                        }
                        isFlipped={isFlipped}
                        onFlip={() => setIsFlipped((f) => !f)}
                        className="w-full h-full"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={handlePrev}
                    disabled={flashcardIdx === 0}
                    className="px-4 py-2 border border-border bg-surface text-foreground font-semibold text-xs md:text-sm rounded-xl hover:bg-surface-hover transition-all disabled:opacity-50"
                  >
                    Zurück
                  </button>
                  <button
                    onClick={() => handleToggleMastered(currentVocab.de)}
                    className={cn(
                      'px-4 py-2 border text-xs md:text-sm font-semibold rounded-xl transition-all flex items-center space-x-1.5',
                      vocabMastered.includes(currentVocab.de)
                        ? 'bg-primary/10 text-primary border-primary/20'
                        : 'border-border bg-surface text-muted hover:text-primary hover:border-primary/20'
                    )}
                  >
                    <CheckCircleIcon className="h-4.5 w-4.5" />
                    <span>{vocabMastered.includes(currentVocab.de) ? 'Gelernt' : 'Als gelernt markieren'}</span>
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={flashcardIdx === filteredVocab.length - 1}
                    className="px-4 py-2 border border-border bg-surface text-foreground font-semibold text-xs md:text-sm rounded-xl hover:bg-surface-hover transition-all disabled:opacity-50"
                  >
                    Weiter
                  </button>
                </div>

                <span className="text-xs text-muted font-semibold mt-4">
                  Vokabel {flashcardIdx + 1} von {filteredVocab.length}
                </span>
              </>
            ) : (
              <div className="text-center py-16 bg-surface border border-border rounded-2xl w-full max-w-lg">
                <p className="text-muted text-sm">Keine Vokabeln vorhanden.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
