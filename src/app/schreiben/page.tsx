'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { schreibenTeil1, schreibenTeil2, schreibenTeil3 } from '@/data/redemittel';
import { letterTopics, formalTopics } from '@/data/scenarios';
import { RedemittelCard } from '@/components/features/RedemittelCard';
import { PenIcon, BookOpenIcon, CheckCircleIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function SchreibenModule() {
  const { redemittelMastered, markRedemittelMastered } = useAppStore();
  const [activeTab, setActiveTab] = useState<'teil1' | 'teil2' | 'teil3'>('teil1');

  // Group Redemittel by function for each section
  const getGroupedRedemittel = (section: string) => {
    const list =
      section === 'teil1'
        ? schreibenTeil1
        : section === 'teil2'
        ? schreibenTeil2
        : schreibenTeil3;

    const groups: Record<string, typeof list> = {};

    list.forEach((item) => {
      // Clean subsection name
      let sub = 'Allgemein';
      if (item.de.toLowerCase().includes('lieber') || item.de.toLowerCase().includes('geehrte')) {
        sub = 'Anrede (Salam Pembuka)';
      } else if (
        item.de.toLowerCase().includes('wie geht') ||
        item.de.toLowerCase().includes('danke') ||
        item.de.toLowerCase().includes('schreibe') ||
        item.de.toLowerCase().includes('einladung')
      ) {
        sub = 'Einleitung (Pembuka)';
      } else if (
        item.de.toLowerCase().includes('könnten') ||
        item.de.toLowerCase().includes('wie wäre') ||
        item.de.toLowerCase().includes('hast du')
      ) {
        sub = 'Vorschlag / Termine (Usulan)';
      } else if (
        item.de.toLowerCase().includes('schreib') ||
        item.de.toLowerCase().includes('warte') ||
        item.de.toLowerCase().includes('verständnis') ||
        item.de.toLowerCase().includes('hoffe')
      ) {
        sub = 'Schlusssatz (Penutup)';
      } else if (
        item.de.toLowerCase().includes('grüße') ||
        item.de.toLowerCase().includes('bis bald') ||
        item.de.toLowerCase().includes('dein')
      ) {
        sub = 'Gruß (Salam Penutup)';
      } else if (
        item.de.toLowerCase().includes('meinung') ||
        item.de.toLowerCase().includes('denke') ||
        item.de.toLowerCase().includes('glaube') ||
        item.de.toLowerCase().includes('ansicht')
      ) {
        sub = 'Meinung äußern (Menyatakan Pendapat)';
      } else if (
        item.de.toLowerCase().includes('zwar') ||
        item.de.toLowerCase().includes('einerseits') ||
        item.de.toLowerCase().includes('außerdem') ||
        item.de.toLowerCase().includes('hinzu kommt')
      ) {
        sub = 'Begründung & Argumente (Frasa Transisi)';
      } else if (
        item.de.toLowerCase().includes('tut mir leid') ||
        item.de.toLowerCase().includes('entschuldigen') ||
        item.de.toLowerCase().includes('leider')
      ) {
        sub = 'Entschuldigung (Permintaan Maaf)';
      } else if (
        item.de.toLowerCase().includes('krank') ||
        item.de.toLowerCase().includes('termin') ||
        item.de.toLowerCase().includes('fieber')
      ) {
        sub = 'Grund des Fehlens (Alasan)';
      }

      if (!groups[sub]) groups[sub] = [];
      groups[sub].push(item);
    });

    return groups;
  };

  const currentGroups = getGroupedRedemittel(activeTab);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      <div className="mb-8 border-b border-border/10 pb-6">
        <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
          Schreiben (Modul schriftliche Prüfung)
        </h1>
        <p className="text-muted text-xs md:text-sm mt-0.5">
          Bereite dich auf die 3 Schreibaufgaben der B1-Prüfung vor.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border/10 mb-8 space-x-6 text-sm font-medium overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('teil1')}
          className={cn(
            'pb-3 border-b-2 transition-all font-semibold flex-shrink-0',
            activeTab === 'teil1' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-foreground'
          )}
        >
          Teil 1: Informelle E-Mail (~80 W.)
        </button>
        <button
          onClick={() => setActiveTab('teil2')}
          className={cn(
            'pb-3 border-b-2 transition-all font-semibold flex-shrink-0',
            activeTab === 'teil2' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-foreground'
          )}
        >
          Teil 2: Stellungnahme (~80 W.)
        </button>
        <button
          onClick={() => setActiveTab('teil3')}
          className={cn(
            'pb-3 border-b-2 transition-all font-semibold flex-shrink-0',
            activeTab === 'teil3' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-foreground'
          )}
        >
          Teil 3: Formelle E-Mail (~40 W.)
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Left side: Redemittel lists */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(currentGroups).map(([groupTitle, list]) => (
              <div key={groupTitle} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-border/10 pb-2">
                  {groupTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {list.map((r) => (
                    <RedemittelCard
                      key={r.id}
                      id={r.id}
                      de={r.de}
                      idTranslation={r.id_translation}
                      isMastered={redemittelMastered.includes(r.id)}
                      onToggleMastered={() => markRedemittelMastered(r.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right side: Example topics & writing prompts */}
          <div className="space-y-6">
            <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm">
              <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 border-b border-border/10 pb-2 flex items-center">
                <PenIcon className="h-4.5 w-4.5 mr-2 text-primary" />
                Prüfungstipps & Struktur
              </h3>
              <div className="text-xs text-muted leading-relaxed space-y-3">
                {activeTab === 'teil1' && (
                  <>
                    <p>
                      <strong>Ziel:</strong> Schreibe eine informelle E-Mail (~80 Wörter) an einen Freund.
                    </p>
                    <p>
                      <strong>Struktur:</strong>
                    </p>
                    <ol className="list-decimal pl-4 space-y-1">
                      <li>Anrede (z.B. Lieber Peter, / Liebe Anna,)</li>
                      <li>Einleitung (z.B. Wie geht es dir?)</li>
                      <li>Hauptteil (Beschreibe das Ereignis/Problem)</li>
                      <li>Vorschlag (Schlage ein Treffen vor)</li>
                      <li>Schluss (Schreib mir bald!)</li>
                      <li>Gruß (z.B. Viele Grüße,)</li>
                    </ol>
                  </>
                )}
                {activeTab === 'teil2' && (
                  <>
                    <p>
                      <strong>Ziel:</strong> Schreibe deine Meinung (~80 Wörter) zu einem kontroversen Thema in einem Blog/Forum.
                    </p>
                    <p>
                      <strong>Tipps:</strong>
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Beziehe Stellung zu der anderen Meinung.</li>
                      <li>Nutze Konnektoren wie <em>obwohl</em>, <em>weil</em> und <em>zwar... aber...</em>.</li>
                      <li>Begründe deine Meinung mit guten Argumenten.</li>
                    </ul>
                  </>
                )}
                {activeTab === 'teil3' && (
                  <>
                    <p>
                      <strong>Ziel:</strong> Schreibe eine formelle E-Mail (~40 Wörter) z.B. eine Entschuldigung für einen Deutschkurs.
                    </p>
                    <p>
                      <strong>Struktur:</strong>
                    </p>
                    <ol className="list-decimal pl-4 space-y-1">
                      <li>Formelle Anrede (z.B. Sehr geehrte Frau Müller,)</li>
                      <li>Grund (z.B. Ich schreibe Ihnen, weil...)</li>
                      <li>Höfliche Entschuldigung (z.B. Es tut mir leid...)</li>
                      <li>Schluss/Bitte (z.B. Ich hoffe auf Ihr Verständnis.)</li>
                      <li>Formeller Gruß (Mit freundlichen Grüßen,)</li>
                    </ol>
                  </>
                )}
              </div>
            </div>

            <div className="bg-surface border border-border p-6 rounded-2xl shadow-sm">
              <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 border-b border-border/10 pb-2 flex items-center">
                <BookOpenIcon className="h-4.5 w-4.5 mr-2 text-primary" />
                Musteraufgaben & Themen
              </h3>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {activeTab === 'teil1' &&
                  letterTopics.map((topic) => (
                    <div key={topic.id} className="border-b border-border/10 pb-3 last:border-0 last:pb-0">
                      <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
                        Aufgabe {topic.id}
                      </span>
                      <h4 className="font-semibold text-foreground text-sm mt-1">{topic.topic}</h4>
                      <p className="text-muted text-xs mt-1 leading-normal italic">{topic.mainContent}</p>
                    </div>
                  ))}
                {activeTab === 'teil3' &&
                  formalTopics.map((topic) => (
                    <div key={topic.id} className="border-b border-border/10 pb-3 last:border-0 last:pb-0">
                      <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded">
                        Aufgabe {topic.id}
                      </span>
                      <h4 className="font-semibold text-foreground text-sm mt-1">{topic.topic}</h4>
                      <p className="text-muted text-xs mt-1 leading-normal italic">{topic.content}</p>
                    </div>
                  ))}
                {activeTab === 'teil2' && (
                  <div className="text-xs text-muted">
                    Siehe den <strong>Themen Explorer</strong> für detaillierte Pro- & Contra-Argumente aller 67 Themen. Jeder dieser Argumente dient als Muster für Teil 2 Stellungnahmen.
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
