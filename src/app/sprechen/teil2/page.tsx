'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { themes } from '@/data/themes';
import { sprechenTeil2 } from '@/data/redemittel';
import { presentationTemplate } from '@/data/presentation-template';
import { Timer } from '@/components/features/Timer';
import { VoiceRecorder } from '@/components/features/VoiceRecorder';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  MicrophoneIcon,
  TimerIcon,
  BrainIcon,
  BookOpenIcon,
  ChevronDownIcon,
  RefreshIcon
} from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function PresentationBuilder() {
  const {
    savePresentationDraft,
    markPresentationCompleted,
    addReviewItem,
    showTranslations,
    presentationDrafts,
    setLastActivity,
  } = useAppStore();

  const [selectedThemeId, setSelectedThemeId] = useState<number>(7); // Default to theme 7 (Einkaufen im Internet)
  const [currentFolie, setCurrentFolie] = useState<number>(1);
  const [draftText, setDraftText] = useState<string>('');
  const [showBeispiel, setShowBeispiel] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  // Folien structure
  const folienDetails = [
    {
      num: 1,
      title: 'Folie 1: Einleitung',
      desc: 'Begrüße das Publikum, nenne dein Thema und kündige die Struktur deines Vortrags an.',
      redemittelKey: 'folie1',
    },
    {
      num: 2,
      title: 'Folie 2: Persönliche Erfahrung',
      desc: 'Schildere deine eigenen Erfahrungen mit dem Thema. Wenn du keine hast, erzähle von einem Freund.',
      redemittelKey: 'folie2',
    },
    {
      num: 3,
      title: 'Folie 3: Situation in Indonesien',
      desc: 'Beschreibe die Situation und Beliebtheit in deiner Heimat (Indonesien). Verwende repräsentative Beispiele.',
      redemittelKey: 'folie3',
    },
    {
      num: 4,
      title: 'Folie 4: Vor- und Nachteile + Meinung',
      desc: 'Nenne die wichtigsten Argumente (Vor- und Nachteile) und äußere deine eigene Meinung.',
      redemittelKey: 'folie4',
    },
    {
      num: 5,
      title: 'Folie 5: Schluss + Dank',
      desc: 'Fasse kurz zusammen, bedanke dich beim Publikum und lade zu Fragen ein.',
      redemittelKey: 'folie5',
    },
  ];

  const theme = themes.find((t) => t.id === selectedThemeId) || themes[0];

  // Set last activity
  useEffect(() => {
    setLastActivity({
      type: `Vortrag: ${theme.titleDe}`,
      id: theme.id.toString(),
      route: `/sprechen/teil2`,
    });
  }, [theme]);

  // Load existing draft if any
  useEffect(() => {
    const existingDraft = presentationDrafts[selectedThemeId];
    if (existingDraft && existingDraft.folien[currentFolie]) {
      setDraftText(existingDraft.folien[currentFolie]);
    } else {
      setDraftText('');
    }
    setShowBeispiel(false);
  }, [selectedThemeId, currentFolie]);

  const handleTextChange = (val: string) => {
    setDraftText(val);
    const existingDraft = presentationDrafts[selectedThemeId] || {
      themeId: selectedThemeId,
      folien: {},
    };
    savePresentationDraft(selectedThemeId, {
      ...existingDraft.folien,
      [currentFolie]: val,
    });
  };

  const handleChipClick = (phrase: string) => {
    const newText = draftText ? `${draftText} ${phrase}` : phrase;
    handleTextChange(newText);
  };

  const handleNext = () => {
    if (currentFolie < 5) {
      setCurrentFolie((f) => f + 1);
    } else {
      // Complete presentation
      setIsCompleted(true);
      markPresentationCompleted(selectedThemeId);
      addReviewItem({
        id: `presentation_${selectedThemeId}`,
        type: 'presentation',
        itemId: selectedThemeId.toString(),
      });
    }
  };

  const handlePrev = () => {
    if (currentFolie > 1) {
      setCurrentFolie((f) => f - 1);
    }
  };

  const handleRestart = () => {
    setIsCompleted(false);
    setCurrentFolie(1);
    setDraftText('');
  };

  // Extract relevant redemittel from Sprechen Teil 2
  const getFolieRedemittel = (folieNum: number) => {
    switch (folieNum) {
      case 1:
        return sprechenTeil2.filter(
          (r) =>
            r.de.toLowerCase().includes('begrüß') ||
            r.de.toLowerCase().includes('thema') ||
            r.de.toLowerCase().includes('struktur') ||
            r.de.toLowerCase().includes('folgenden teilen')
        );
      case 2:
        return sprechenTeil2.filter(
          (r) =>
            r.de.toLowerCase().includes('persönlich') ||
            r.de.toLowerCase().includes('erfahrung') ||
            r.de.toLowerCase().includes('als ich') ||
            r.de.toLowerCase().includes('kind')
        );
      case 3:
        return sprechenTeil2.filter(
          (r) =>
            r.de.toLowerCase().includes('heimatland') ||
            r.de.toLowerCase().includes('indonesien') ||
            r.de.toLowerCase().includes('bei uns') ||
            r.de.toLowerCase().includes('indonesier')
        );
      case 4:
        return sprechenTeil2.filter(
          (r) =>
            r.de.toLowerCase().includes('vorteil') ||
            r.de.toLowerCase().includes('nachteil') ||
            r.de.toLowerCase().includes('einerseits') ||
            r.de.toLowerCase().includes('meinung') ||
            r.de.toLowerCase().includes('überzeugt') ||
            r.de.toLowerCase().includes('beispiel')
        );
      case 5:
        return sprechenTeil2.filter(
          (r) =>
            r.de.toLowerCase().includes('schluss') ||
            r.de.toLowerCase().includes('aufmerksamkeit') ||
            r.de.toLowerCase().includes('dank') ||
            r.de.toLowerCase().includes('zuhören') ||
            r.de.toLowerCase().includes('fragen')
        );
      default:
        return [];
    }
  };

  const currentRedemittel = getFolieRedemittel(currentFolie);

  // Get Beispiel answer (only theme 7 has full model answer in presentationTemplate)
  const getBeispielAnswer = () => {
    if (selectedThemeId === 7) {
      const folieTemp = presentationTemplate.find((p) => p.folie === currentFolie);
      return folieTemp ? folieTemp.content : 'Kein Beispiel verfügbar.';
    }
    // Generic generator based on arguments
    const prosStr = theme.arguments.filter(a => a.type === 'pro').map(a => a.de).slice(0, 2).join('. ');
    const consStr = theme.arguments.filter(a => a.type === 'contra').map(a => a.de).slice(0, 2).join('. ');
    
    switch (currentFolie) {
      case 1:
        return `Guten Tag. Das Thema meiner Präsentation ist ${theme.titleDe}. Zuerst spreche ich über meine persönliche Erfahrung. Danach beschreibe ich die Situation in Indonesien. Dann zeige ich Vor- und Nachteile. Zum Schluss sage ich meine Meinung.`;
      case 2:
        return `Ich persönlich habe schon Erfahrungen mit diesem Thema. In meiner Familie ist es üblich, dass wir uns damit beschäftigen. Letztes Jahr habe ich das selbst ausprobiert und es war sehr interessant.`;
      case 3:
        return `In meinem Heimatland Indonesien ist die Situation so, dass die meisten Menschen ${theme.titleDe} für sehr wichtig halten. Besonders in großen Städten wie Jakarta ist das sehr beliebt.`;
      case 4:
        return `Ein Vorteil ist: ${prosStr || 'Es ist sehr gut'}. Ein Nachteil ist hingegen: ${consStr || 'Es kostet viel Geld'}. Meiner Meinung nach überwiegen die Vorteile.`;
      case 5:
        return `Zusammenfassend kann man sagen, dass dieses Thema sehr aktuell ist. Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit. Haben Sie noch Fragen?`;
      default:
        return '';
    }
  };

  const currentFolieDetails = folienDetails.find((f) => f.num === currentFolie)!;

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

      <AnimatePresence mode="wait">
        {!isCompleted ? (
          <motion.div
            key="builder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            {/* Header configuration */}
            <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="w-full md:w-auto">
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">
                  Prüfungsthema auswählen
                </label>
                <div className="relative">
                  <select
                    value={selectedThemeId}
                    onChange={(e) => {
                      setSelectedThemeId(parseInt(e.target.value, 10));
                      setCurrentFolie(1);
                    }}
                    className="block w-full md:w-80 px-4 py-2 bg-surface border border-border rounded-xl text-foreground text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-10 appearance-none shadow-sm cursor-pointer"
                  >
                    {themes.map((t) => (
                      <option key={t.id} value={t.id}>
                        Thema {t.id}: {t.titleDe}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-muted">
                    <ChevronDownIcon className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Timer initialSeconds={240} />
                <VoiceRecorder />
              </div>
            </div>

            {/* Presentation Builder Core */}
            <div className="relative overflow-hidden min-h-[480px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFolie}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {/* Left side: Guide & text editor */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Progress bar */}
                    <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm">
                      <div className="flex justify-between items-center text-xs font-bold text-primary uppercase tracking-wider mb-3">
                        <span>{currentFolieDetails.title}</span>
                        <span>Folie {currentFolie} / 5</span>
                      </div>
                      <div className="w-full bg-border/30 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-primary h-full transition-all duration-300"
                          style={{ width: `${(currentFolie / 5) * 100}%` }}
                        />
                      </div>
                      <p className="text-muted text-xs md:text-sm mt-3 leading-relaxed">
                        {currentFolieDetails.desc}
                      </p>
                    </div>

                    {/* Text editor */}
                    <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex justify-between items-center border-b border-border/10 pb-2">
                        <span className="text-xs font-bold text-muted uppercase tracking-wider">
                          Deine Notizen / Freies Sprechen
                        </span>
                        <span className="text-[10px] text-muted font-medium">
                          {draftText.split(/\s+/).filter(Boolean).length} Wörter
                        </span>
                      </div>
                      <textarea
                        value={draftText}
                        onChange={(e) => handleTextChange(e.target.value)}
                        placeholder="Formuliere hier deine eigenen Sätze auf Deutsch (Generation Effect)..."
                        className="w-full h-44 bg-surface border border-border rounded-xl text-foreground text-sm p-4 placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-mono leading-relaxed"
                      />

                      <div className="flex justify-between items-center pt-2">
                        <button
                          onClick={handlePrev}
                          disabled={currentFolie === 1}
                          className="flex items-center space-x-1.5 px-4 py-2 border border-border bg-surface hover:bg-surface-hover font-semibold text-xs rounded-xl disabled:opacity-50 transition-all shadow-sm"
                        >
                          <ArrowLeftIcon className="h-4 w-4" />
                          <span>Zurück</span>
                        </button>
                        <button
                          onClick={handleNext}
                          className="flex items-center space-x-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white font-semibold text-xs rounded-xl transition-all shadow-sm"
                        >
                          <span>{currentFolie === 5 ? 'Vortrag beenden' : 'Nächste Folie'}</span>
                          <ArrowRightIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Collapsible Model Answer */}
                    <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
                      <button
                        onClick={() => setShowBeispiel(!showBeispiel)}
                        className="w-full px-6 py-4 bg-surface-hover/20 hover:bg-surface-hover/40 text-left flex justify-between items-center transition-all"
                      >
                        <span className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center">
                          <BookOpenIcon className="h-4.5 w-4.5 mr-2 text-primary" />
                          Musterantwort (Beispiel) anzeigen
                        </span>
                        <ChevronDownIcon
                          className={cn('h-4 w-4 text-muted transition-transform', showBeispiel && 'rotate-180')}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {showBeispiel && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden border-t border-border/10 bg-surface"
                          >
                            <div className="p-6">
                              <p className="text-sm md:text-base text-foreground font-mono leading-relaxed whitespace-pre-line bg-surface-hover/30 p-4 rounded-xl border border-border/60">
                                {getBeispielAnswer()}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Right side: Clickable chips / Redemittel */}
                  <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm h-fit">
                    <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 border-b border-border/10 pb-2">
                      Redemittel-Chips (Zum Einfügen klicken)
                    </h3>
                    {currentRedemittel.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {currentRedemittel.map((r, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleChipClick(r.de)}
                            className="px-3 py-2 bg-surface-hover/50 hover:bg-primary hover:text-white border border-border rounded-xl text-xs text-foreground font-medium text-left transition-all leading-normal active:scale-95"
                          >
                            <span className="block font-semibold">{r.de}</span>
                            {showTranslations && (
                              <span className="block text-[10px] text-muted mt-0.5 group-hover:text-white/80 line-clamp-1">
                                {r.id_translation}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted text-xs">Keine spezifischen Redemittel für diese Folie.</p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* Completion Screen */
          <motion.div
            key="completion"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-md mx-auto text-center py-12 bg-surface border border-border rounded-3xl p-8 shadow-md"
          >
            <div className="h-20 w-20 bg-primary/10 text-primary border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="h-10 w-10" />
            </div>
            <h2 className="text-2xl font-black text-foreground mb-2">
              Vortrag abgeschlossen!
            </h2>
            <p className="text-sm md:text-base text-muted mb-8 leading-relaxed">
              Hervorragend! Du hast deine Präsentation zu Thema {theme.id} erfolgreich gehalten. Der Vortrag wurde in deine Spaced-Repetition-Warteschlange einsortiert.
            </p>

            <div className="space-y-3">
              <Link
                href="/review"
                className="w-full flex items-center justify-center space-x-2 py-3 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
              >
                <BrainIcon className="h-5 w-5" />
                <span>Review Session starten</span>
              </Link>
              <button
                onClick={handleRestart}
                className="w-full flex items-center justify-center space-x-2 py-3 border border-border hover:bg-surface-hover text-foreground text-sm font-semibold rounded-xl transition-all shadow-sm"
              >
                <RefreshIcon className="h-5 w-5 text-primary" />
                <span>Vortrag wiederholen</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
