'use client';

import Link from 'next/link';
import { MicrophoneIcon, BookOpenIcon, TargetIcon, FlashcardIcon } from '@/components/ui/icons';

export default function SpeakingDashboard() {
  const parts = [
    {
      title: 'Teil 1: Gemeinsam planen',
      description: 'Plane eine Aktivität oder ein Event mit deinem Partner. Lerne Redemittel zum Vorschlagen, Zusagen, Absagen und Vereinbaren von Zeitpunkten.',
      href: '/sprechen/teil1',
      icon: FlashcardIcon,
      color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
      badge: '29+ Szenarien',
    },
    {
      title: 'Teil 2: Präsentation (Presentation Builder)',
      description: 'Halte einen Vortrag zu einem Thema über 5 strukturierte Folien. Nutze den interaktiven Builder mit Sprachaufzeichnung und Stoppuhr.',
      href: '/sprechen/teil2',
      icon: MicrophoneIcon,
      color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400',
      badge: 'Flaggschiff-Feature',
    },
    {
      title: 'Teil 3: Feedback & Fragen',
      description: 'Gib Feedback zum Vortrag deines Partners, stelle Verständnisfragen und beantworte Fragen zu deiner eigenen Präsentation.',
      href: '/sprechen/teil3',
      icon: TargetIcon,
      color: 'bg-purple-500/10 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400',
      badge: 'Feedback-Trainer',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8 border-b border-border/10 pb-6">
        <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
          Sprechen (Modul mündliche Prüfung)
        </h1>
        <p className="text-muted text-xs md:text-sm mt-0.5">
          Bereite dich strukturiert auf alle 3 Teile der mündlichen B1-Prüfung vor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {parts.map((p) => (
          <div key={p.title} className="bg-surface border border-border p-6 rounded-2xl shadow-sm flex flex-col justify-between hover-lift">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-xl ${p.color}`}>
                  <p.icon className="h-6 w-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-border/25 rounded text-muted">
                  {p.badge}
                </span>
              </div>
              <h3 className="font-bold text-foreground text-base md:text-lg mb-2">
                {p.title}
              </h3>
              <p className="text-muted text-xs md:text-sm leading-relaxed mb-6">
                {p.description}
              </p>
            </div>
            <Link
              href={p.href}
              className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-xl text-center transition-all shadow-sm"
            >
              Starten
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
