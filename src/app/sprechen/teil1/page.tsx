'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { sprechenTeil1 } from '@/data/redemittel';
import { planningScenarios } from '@/data/scenarios';
import { Flashcard } from '@/components/features/Flashcard';
import { ArrowLeftIcon, CheckCircleIcon, FlashcardIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function SprechenTeil1() {
  const { showTranslations, redemittelMastered, markRedemittelMastered } = useAppStore();
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    if (currentCardIdx < sprechenTeil1.length - 1) {
      setCurrentCardIdx((i) => i + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentCardIdx > 0) {
      setCurrentCardIdx((i) => i - 1);
      setIsFlipped(false);
    }
  };

  const currentRedemittel = sprechenTeil1[currentCardIdx];
  const isMastered = redemittelMastered.includes(currentRedemittel?.id || '');

  const toggleMastered = () => {
    if (currentRedemittel) {
      markRedemittelMastered(currentRedemittel.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      <Link
        href="/sprechen"
        className="flex items-center space-x-1.5 text-muted hover:text-foreground text-xs md:text-sm font-semibold mb-6 transition-all"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        <span>Zurück zu Sprechen</span>
      </Link>

      <div className="mb-8 border-b border-border/10 pb-6">
        <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
          Sprechen Teil 1 — Gemeinsam planen
        </h1>
        <p className="text-muted text-xs md:text-sm mt-0.5">
          Übe wichtige Sätze mit Flashcards und sieh dir typische Prüfungsszenarien an.
        </p>
      </div>

      {/* Flashcards Section */}
      <div className="flex flex-col items-center justify-center mb-12">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted mb-4 flex items-center">
          <FlashcardIcon className="h-4 w-4 mr-1.5 text-primary" />
          Redemittel Flashcards ({currentCardIdx + 1} / {sprechenTeil1.length})
        </h2>

        {currentRedemittel && (
          <div className="w-full max-w-lg aspect-[5/3] relative overflow-hidden mb-6 rounded-2xl shadow-md border border-border">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCardIdx}
                initial={{ opacity: 0, x: 45 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -45 }}
                transition={{ type: 'spring', stiffness: 280, damping: 25 }}
                className="absolute inset-0"
              >
                <Flashcard
                  front={
                    <div className="flex flex-col items-center justify-center p-6">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-0.5 rounded-full mb-3">
                        Deutsch
                      </span>
                      <p className="text-lg md:text-xl font-bold text-foreground max-w-md leading-relaxed">
                        {currentRedemittel.de}
                      </p>
                    </div>
                  }
                  back={
                    <div className="flex flex-col items-center justify-center p-6">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-0.5 rounded-full mb-3">
                        Indonesisch
                      </span>
                      <p className="text-base md:text-lg text-foreground max-w-md leading-relaxed">
                        {currentRedemittel.id_translation}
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
        )}

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrev}
            disabled={currentCardIdx === 0}
            className="px-4 py-2 border border-border bg-surface text-foreground font-semibold text-xs md:text-sm rounded-xl hover:bg-surface-hover transition-all disabled:opacity-50"
          >
            Zurück
          </button>
          <button
            onClick={toggleMastered}
            className={cn(
              'px-4 py-2 border text-xs md:text-sm font-semibold rounded-xl transition-all flex items-center space-x-1.5',
              isMastered
                ? 'bg-primary/10 text-primary border-primary/20'
                : 'border-border bg-surface text-muted hover:text-primary hover:border-primary/20'
            )}
          >
            <CheckCircleIcon className="h-4.5 w-4.5" />
            <span>{isMastered ? 'Gelernt' : 'Als gelernt markieren'}</span>
          </button>
          <button
            onClick={handleNext}
            disabled={currentCardIdx === sprechenTeil1.length - 1}
            className="px-4 py-2 border border-border bg-surface text-foreground font-semibold text-xs md:text-sm rounded-xl hover:bg-surface-hover transition-all disabled:opacity-50"
          >
            Weiter
          </button>
        </div>
      </div>

      {/* Scenarios Section */}
      <h2 className="text-base md:text-lg font-bold text-foreground mb-4">
        Prüfungsszenarien (Planungsthemen)
      </h2>
      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border/10 text-left">
            <thead className="bg-surface-hover/30 text-xs font-semibold text-muted tracking-wider uppercase">
              <tr>
                <th scope="col" className="px-6 py-3 w-16">Nr.</th>
                <th scope="col" className="px-6 py-3">Situation / Thema</th>
                <th scope="col" className="px-6 py-3">Punkte zu planen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/10 text-xs md:text-sm">
              {planningScenarios.map((scen, idx) => (
                <tr key={idx} className="hover:bg-surface-hover/20">
                  <td className="px-6 py-4 font-semibold text-muted">
                    {scen.isExtra ? `E-${idx - 28}` : scen.id}
                  </td>
                  <td className="px-6 py-4 font-bold text-foreground">
                    {scen.scenario}
                  </td>
                  <td className="px-6 py-4 text-muted leading-relaxed">
                    {scen.planningPoints}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
