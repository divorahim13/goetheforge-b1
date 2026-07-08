'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { ProgressRing } from '@/components/features/ProgressRing';
import {
  BookOpenIcon,
  BrainIcon,
  MicrophoneIcon,
  PenIcon,
  FlashcardIcon,
  FireIcon,
  TrendUpIcon,
  TargetIcon,
  CalendarIcon,
  InfoIcon,
} from '@/components/ui/icons';
import { themes } from '@/data/themes';
import { allRedemittel } from '@/data/redemittel';
import { vocabulary } from '@/data/vocabulary';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 16 } },
};

export default function Dashboard() {
  const {
    themesLearned,
    redemittelMastered,
    vocabMastered,
    presentationsCompleted,
    streak,
    lastActivity,
    getDueItems,
    updateStreak,
    getOverallProgress,
  } = useAppStore();

  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    updateStreak();
    setDueCount(getDueItems().length);
  }, []);

  const overallProgress = getOverallProgress();

  const modules = [
    {
      title: 'Themen Explorer',
      description: 'Lerne Pro- & Contra-Argumente für alle 67 Prüfungsthemen.',
      href: '/themen',
      icon: BookOpenIcon,
      color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
      progress: `${themesLearned.length} / ${themes.length}`,
    },
    {
      title: 'Speaking Module',
      description: 'Präsentiere, plane gemeinsam und reagiere auf Feedback.',
      href: '/sprechen',
      icon: MicrophoneIcon,
      color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400',
      progress: `${presentationsCompleted.length} Vorträge`,
    },
    {
      title: 'Writing Module',
      description: 'Redemittel und Musterbriefe für E-Mail und Stellungnahme.',
      href: '/schreiben',
      icon: PenIcon,
      color: 'bg-purple-500/10 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400',
      progress: '3 Teile',
    },
    {
      title: 'Wortschatz-Trainer',
      description: 'Thematischer Wortschatz nach Artikeln farbcodiert lernen.',
      href: '/wortschatz',
      icon: FlashcardIcon,
      color: 'bg-orange-500/10 text-orange-600 dark:bg-orange-950/20 dark:text-orange-400',
      progress: `${vocabMastered.length} / ${vocabulary.length}`,
    },
    {
      title: 'Redemittel Masterliste',
      description: 'Alle Prüfungsausdrücke nach Funktionen geordnet.',
      href: '/redemittel',
      icon: TargetIcon,
      color: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-950/20 dark:text-cyan-400',
      progress: `${redemittelMastered.length} / ${allRedemittel.length}`,
    },
    {
      title: 'Spaced Repetition',
      description: 'Karteikarten basierend auf der Vergessenskurve lernen.',
      href: '/review',
      icon: BrainIcon,
      color: 'bg-red-500/10 text-red-600 dark:bg-red-950/20 dark:text-red-400',
      progress: `${dueCount} fällig`,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-border/10 pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
            GoetheForge B1
          </h1>
          <p className="text-muted text-sm md:text-base mt-1">
            Deine interaktive Vorbereitung für Goethe/ÖSD Zertifikat B1.
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-orange-500/10 text-orange-600 border border-orange-200 dark:border-orange-950 rounded-xl">
            <FireIcon className="h-5 w-5" />
            <span className="font-bold text-sm">{streak} Tage Streak</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Progress Card */}
        <div className="bg-surface border border-border p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex-1 pr-4">
            <h3 className="text-sm font-semibold text-muted tracking-wide uppercase">
              Gesamtfortschritt
            </h3>
            <p className="text-2xl font-bold text-foreground mt-2">
              Drüberbleiben, Divo!
            </p>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              Gewichtet nach Themen, Redemitteln, Wortschatz und Vorträgen.
            </p>
          </div>
          <ProgressRing progress={overallProgress} size={90} strokeWidth={7} />
        </div>

        {/* Due Card */}
        <div className="bg-surface border border-border p-6 rounded-2xl flex flex-col justify-between shadow-sm lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-muted tracking-wide uppercase">
                Spaced Repetition
              </h3>
              <p className="text-xl font-bold text-foreground mt-1">
                {dueCount > 0
                  ? `Du hast ${dueCount} fällige Karten zur Wiederholung.`
                  : 'Ausgezeichnet! Alle Karten sind im Moment gelernt.'}
              </p>
            </div>
            <div className="p-2 bg-red-500/10 text-red-600 rounded-xl">
              <BrainIcon className="h-6 w-6" />
            </div>
          </div>
          <div className="flex items-center justify-between mt-6 border-t border-border/10 pt-4">
            <span className="text-xs text-muted flex items-center">
              <CalendarIcon className="h-4 w-4 mr-1 text-muted" />
              Tägliche Wiederholung sichert den Lernerfolg.
            </span>
            <Link
              href="/review"
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all shadow-sm ${
                dueCount > 0
                  ? 'bg-primary text-white hover:bg-primary-hover'
                  : 'bg-border text-muted cursor-not-allowed'
              }`}
            >
              Jetzt wiederholen
            </Link>
          </div>
        </div>
      </div>

      {/* Continue last activity card */}
      {lastActivity && (
        <div className="bg-surface border border-border/60 hover:border-primary/20 p-4 rounded-xl shadow-sm mb-10 flex items-center justify-between transition-all group">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <TrendUpIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                Weitermachen
              </span>
              <h4 className="text-sm font-semibold text-foreground leading-none mt-0.5">
                Letzte Aktivität: {lastActivity.type}
              </h4>
            </div>
          </div>
          <Link
            href={lastActivity.route}
            className="text-xs font-semibold text-primary group-hover:underline flex items-center"
          >
            Fortsetzen &rarr;
          </Link>
        </div>
      )}

      {/* Modules Grid */}
      <h2 className="text-lg md:text-xl font-bold text-foreground mb-4">
        Lernmodule
      </h2>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
      >
        {modules.map((m) => (
          <motion.div variants={itemVariants} key={m.title} className="h-full">
            <Link href={m.href} className="block h-full">
              <div className="bg-surface border border-border p-5 rounded-2xl shadow-sm hover-lift h-full flex flex-col justify-between">
                <div>
                  <div className={`p-2.5 w-fit rounded-xl ${m.color} mb-4`}>
                    <m.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-foreground text-base md:text-lg mb-1 leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-muted text-xs md:text-sm leading-relaxed mb-4">
                    {m.description}
                  </p>
                </div>
                <div className="border-t border-border/10 pt-3 flex justify-between items-center text-xs font-semibold text-primary">
                  <span>Lernstand</span>
                  <span className="bg-border/20 px-2 py-0.5 rounded text-foreground">
                    {m.progress}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Science Panel */}
      <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-primary/10 text-primary rounded-xl flex-shrink-0">
            <InfoIcon className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold text-foreground text-sm md:text-base mb-1">
              Die Wissenschaft hinter GoetheForge
            </h4>
            <div className="text-xs text-muted leading-relaxed space-y-2">
              <p>
                <strong>Spaced Repetition (Ebbinghaus):</strong> Die Abfrage-Intervalle vergrößern sich
                sukzessiv (+1, +3, +7, +14, +30 Tage). So werden Vokabeln genau dann wiederholt, wenn du
                sie fast vergessen hast, was sie dauerhaft im Langzeitgedächtnis verankert.
              </p>
              <p>
                <strong>Generation Effect & Active Recall (DeKeyser & Levelt):</strong> Der Presentation Builder
                zwingt dich, zuerst eigene Sätze frei zu formulieren, bevor du die Musterlösung aufdeckst.
                Dies fördert die synaptische Plastizität und bereitet dich real auf die mündliche Prüfung vor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
