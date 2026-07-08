'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { themes } from '@/data/themes';
import { allRedemittel } from '@/data/redemittel';
import { vocabulary } from '@/data/vocabulary';
import { Flashcard } from '@/components/features/Flashcard';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeftIcon,
  BrainIcon,
  CheckCircleIcon,
  FireIcon,
  RefreshIcon
} from '@/components/ui/icons';

export default function ReviewSession() {
  const {
    getDueItems,
    reviewItem,
    showTranslations,
    streak,
    updateStreak,
  } = useAppStore();

  const [dueItems, setDueItems] = useState<ReturnType<typeof getDueItems>>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    updateStreak();
    setDueItems(getDueItems());
  }, []);

  const currentReview = dueItems[currentIdx];

  const getReviewContent = () => {
    if (!currentReview) return { front: '', back: '', label: '' };

    if (currentReview.type === 'theme') {
      const t = themes.find((item) => item.id.toString() === currentReview.itemId);
      return {
        front: t ? `Hauptargumente für Thema ${t.id}: "${t.titleDe}"` : 'Ungültiges Thema',
        back: t ? (
          <div className="text-left space-y-2 max-h-56 overflow-y-auto pr-1">
            <p className="font-bold text-emerald-600">Pro:</p>
            {t.arguments.filter(a => a.type === 'pro').slice(0, 2).map((a, i) => (
              <p key={i} className="text-xs font-semibold leading-relaxed border-l-2 border-emerald-500 pl-2">{a.de}</p>
            ))}
            <p className="font-bold text-red-600 mt-2">Contra:</p>
            {t.arguments.filter(a => a.type === 'contra').slice(0, 2).map((a, i) => (
              <p key={i} className="text-xs font-semibold leading-relaxed border-l-2 border-red-500 pl-2">{a.de}</p>
            ))}
          </div>
        ) : '',
        label: 'Thema argumentieren',
      };
    }

    if (currentReview.type === 'redemittel') {
      const r = allRedemittel.find((item) => item.id === currentReview.itemId);
      return {
        front: r ? `Redemittel Bedeutung: "${r.id_translation}"` : 'Ungültiges Redemittel',
        back: r ? r.de : '',
        label: 'Ausdruck übersetzen',
      };
    }

    if (currentReview.type === 'vocab') {
      const v = vocabulary.find((item) => item.de === currentReview.itemId);
      return {
        front: v ? `Vokabel-Bedeutung: "${v.id}"` : 'Ungültige Vokabel',
        back: v ? (
          <div className="flex flex-col items-center justify-center">
            {v.article && (
              <span className={cn(
                'px-2 py-0.5 rounded text-xs font-bold uppercase border mb-2 tracking-wide font-mono',
                v.article === 'der' && 'text-der bg-der/10 border-der/20',
                v.article === 'die' && 'text-die bg-die/10 border-die/20',
                v.article === 'das' && 'text-das bg-das/10 border-das/20'
              )}>
                {v.article}
              </span>
            )}
            <span className={cn(
              'font-extrabold text-lg md:text-xl',
              v.article === 'der' && 'text-der',
              v.article === 'die' && 'text-die',
              v.article === 'das' && 'text-das'
            )}>
              {v.de}
            </span>
          </div>
        ) : '',
        label: 'Deutsche Vokabel + Artikel nennen',
      };
    }

    if (currentReview.type === 'presentation') {
      const t = themes.find((item) => item.id === parseInt(currentReview.itemId, 10));
      return {
        front: t ? `Halte deine Kurzpräsentation zu: "${t.titleDe}" (Folie 1-5 im Kopf planen)` : 'Ungültiger Vortrag',
        back: 'Sprich 3-4 Minuten laut über Einleitung, persönliche Erfahrung, Situation in Indonesien, Vor/Nachteile und Schluss.',
        label: 'Kurzvortrag halten (Teil 2)',
      };
    }

    return { front: '', back: '', label: '' };
  };

  const handleRating = (quality: 0 | 1 | 2 | 3) => {
    if (!currentReview) return;
    reviewItem(currentReview.id, quality);
    setIsFlipped(false);

    if (currentIdx < dueItems.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setIsFinished(true);
    }
  };

  const info = getReviewContent();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      <Link
        href="/"
        className="flex items-center space-x-1.5 text-muted hover:text-foreground text-xs md:text-sm font-semibold mb-6 transition-all"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        <span>Zurück zum Dashboard</span>
      </Link>

      <div className="mb-8 border-b border-border/10 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
            Review Session
          </h1>
          <p className="text-muted text-xs md:text-sm mt-0.5">
            Abfrage anstehender Lernkarten basierend auf SuperMemo-2.
          </p>
        </div>
        <div className="flex items-center space-x-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 border border-orange-200 dark:border-orange-950 rounded-xl text-xs font-semibold">
          <FireIcon className="h-4 w-4" />
          <span>{streak} Tage Streak</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isFinished && dueItems.length > 0 && currentReview ? (
          <motion.div
            key="session"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center"
          >
            {/* Progress Indicator */}
            <div className="w-full max-w-lg mb-6 flex justify-between items-center text-xs font-bold text-primary uppercase tracking-wide">
              <span>Karte {currentIdx + 1} von {dueItems.length}</span>
              <span>{dueItems.length - currentIdx - 1} übrig</span>
            </div>

            <span className="text-[10px] font-bold text-muted uppercase tracking-widest bg-border/25 px-2.5 py-0.5 rounded-full mb-4">
              {info.label}
            </span>

            <div className="w-full max-w-lg aspect-[5/3] relative overflow-hidden mb-8 rounded-2xl shadow-md border border-border">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0, x: 45 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -45 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 25 }}
                  className="absolute inset-0"
                >
                  <Flashcard
                    front={
                      <div className="p-6 text-center">
                        <p className="text-base md:text-lg font-bold text-foreground max-w-md leading-relaxed whitespace-pre-line">
                          {info.front}
                        </p>
                      </div>
                    }
                    back={
                      <div className="p-6 text-center flex flex-col items-center justify-center h-full">
                        <div className="w-full">
                          {info.back}
                        </div>
                      </div>
                    }
                    isFlipped={isFlipped}
                    onFlip={() => setIsFlipped((f) => !f)}
                    className="w-full h-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {isFlipped ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-lg">
                <button
                  onClick={() => handleRating(0)}
                  className="py-3 px-4 rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-all font-semibold text-xs md:text-sm text-center"
                >
                  Nochmal (Again)
                </button>
                <button
                  onClick={() => handleRating(1)}
                  className="py-3 px-4 rounded-xl border border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100 transition-all font-semibold text-xs md:text-sm text-center"
                >
                  Schwer (Hard)
                </button>
                <button
                  onClick={() => handleRating(2)}
                  className="py-3 px-4 rounded-xl border border-primary/20 bg-primary-light text-primary hover:bg-primary-light/80 transition-all font-semibold text-xs md:text-sm text-center"
                >
                  Gut (Good)
                </button>
                <button
                  onClick={() => handleRating(3)}
                  className="py-3 px-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-all font-semibold text-xs md:text-sm text-center"
                >
                  Einfach (Easy)
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsFlipped(true)}
                className="px-6 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all shadow-sm w-full max-w-xs text-center"
              >
                Antwort anzeigen
              </button>
            )}
          </motion.div>
        ) : isFinished ? (
          /* Session Completed */
          <motion.div
            key="completed"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center py-12 bg-surface border border-border rounded-3xl p-8 shadow-sm"
          >
            <div className="h-20 w-20 bg-primary/10 text-primary border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="h-10 w-10" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-foreground mb-2">
              Session beendet!
            </h2>
            <p className="text-sm md:text-base text-muted mb-8 leading-relaxed">
              Hervorragend! Du hast alle fälligen Lernkarten für heute erfolgreich wiederholt. Bleib dran für den morgigen Tag!
            </p>

            <Link
              href="/"
              className="w-full flex items-center justify-center space-x-2 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
            >
              <span>Zurück zum Dashboard</span>
            </Link>
          </motion.div>
        ) : (
          /* Empty Queue */
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center py-12 bg-surface border border-border rounded-3xl p-8 shadow-sm"
          >
            <div className="h-20 w-20 bg-primary/10 text-primary border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <BrainIcon className="h-10 w-10" />
            </div>
            <h2 className="text-xl font-black text-foreground mb-2">
              Warteschlange leer!
            </h2>
            <p className="text-sm text-muted mb-8 leading-relaxed">
              Keine fälligen Karten zum Wiederholen. Gehe zum <strong>Themen Explorer</strong> oder der <strong>Redemittel Masterliste</strong>, um neue Karten hinzuzufügen!
            </p>

            <Link
              href="/themen"
              className="w-full flex items-center justify-center space-x-2 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
            >
              <span>Themen erkunden</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
