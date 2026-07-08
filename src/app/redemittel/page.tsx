'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { allRedemittel } from '@/data/redemittel';
import { connectors } from '@/data/connectors';
import { RedemittelCard } from '@/components/features/RedemittelCard';
import { SearchBar } from '@/components/features/SearchBar';
import { cn } from '@/lib/utils';
import { FilterIcon } from '@/components/ui/icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function RedemittelMasterList() {
  const { redemittelMastered, markRedemittelMastered } = useAppStore();
  const [search, setSearch] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('all');

  const sections = [
    'all',
    'schreiben-teil1',
    'schreiben-teil2',
    'schreiben-teil3',
    'sprechen-teil1',
    'sprechen-teil2',
    'sprechen-teil3',
    'connectors',
  ];

  const sectionLabels: Record<string, string> = {
    'all': 'Alle',
    'schreiben-teil1': 'Schreiben Teil 1 (Informell)',
    'schreiben-teil2': 'Schreiben Teil 2 (Stellungnahme)',
    'schreiben-teil3': 'Schreiben Teil 3 (Formell)',
    'sprechen-teil1': 'Sprechen Teil 1 (Planen)',
    'sprechen-teil2': 'Sprechen Teil 2 (Präsentieren)',
    'sprechen-teil3': 'Sprechen Teil 3 (Feedback)',
    'connectors': 'Konnektoren & Übergänge',
  };

  const filteredRedemittel = allRedemittel.filter((r) => {
    const matchesSearch =
      r.de.toLowerCase().includes(search.toLowerCase()) ||
      r.id_translation.toLowerCase().includes(search.toLowerCase());

    const matchesSection = selectedSection === 'all' || r.section === selectedSection;

    return matchesSearch && matchesSection;
  });

  const filteredConnectors = connectors.filter((c) => {
    const matchesSearch =
      c.de.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase());

    return matchesSearch && (selectedSection === 'all' || selectedSection === 'connectors');
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
            Redemittel Masterliste
          </h1>
          <p className="text-muted text-xs md:text-sm mt-0.5">
            Durchsuche alle B1 Formulierungshilfen und Konnektoren.
          </p>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Redemittel suchen..." />
      </div>

      {/* Section filter - Wrapped to prevent cut-off elements on desktop/mobile */}
      <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-border/10 pb-4">
        <div className="flex items-center space-x-1.5 text-muted text-xs font-semibold mr-2">
          <FilterIcon className="h-4 w-4" />
          <span>Prüfungsteil:</span>
        </div>
        {sections.map((sec) => (
          <button
            key={sec}
            onClick={() => setSelectedSection(sec)}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-semibold border transition-all',
              selectedSection === sec
                ? 'bg-primary text-white border-primary'
                : 'bg-surface text-foreground border-border hover:border-primary/20'
            )}
          >
            {sectionLabels[sec]}
          </button>
        ))}
      </div>

      {/* Render Lists */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedSection + '-' + search}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
          className="space-y-8"
        >
          {/* Connectors (if applicable) */}
          {(selectedSection === 'all' || selectedSection === 'connectors') && filteredConnectors.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-border/10 pb-2">
                Konnektoren & Übergänge
              </h3>
              <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
                <table className="min-w-full divide-y divide-border/10">
                  <thead className="bg-surface-hover/30 text-xs font-semibold text-muted tracking-wider text-left uppercase">
                    <tr>
                      <th scope="col" className="px-6 py-3">Konnektor</th>
                      <th scope="col" className="px-6 py-3">Bedeutung</th>
                      <th scope="col" className="px-6 py-3">Typ</th>
                      <th scope="col" className="px-6 py-3">Verbposition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/10 text-sm">
                    {filteredConnectors.map((c, idx) => (
                      <tr key={idx} className="hover:bg-surface-hover/20">
                        <td className="px-6 py-4 font-bold text-foreground">{c.de}</td>
                        <td className="px-6 py-4 text-muted">{c.id}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider',
                            c.type === 'kausal' && 'bg-orange-100 text-orange-800 dark:bg-orange-950/20 dark:text-orange-400',
                            c.type === 'kontrast' && 'bg-red-100 text-red-800 dark:bg-red-950/20 dark:text-red-400',
                            c.type === 'zusatz' && 'bg-blue-100 text-blue-800 dark:bg-blue-950/20 dark:text-blue-400',
                            c.type === 'schluss' && 'bg-purple-100 text-purple-800 dark:bg-purple-950/20 dark:text-purple-400'
                          )}>
                            {c.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted font-mono text-xs">{c.verbPosition || 'Normal'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Regular Redemittel */}
          {filteredRedemittel.length > 0 ? (
            <div className="space-y-4">
              {selectedSection === 'all' && (
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-border/10 pb-2">
                  Prüfungsausdrücke
                </h3>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredRedemittel.map((r) => (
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
          ) : (
            selectedSection !== 'connectors' && (
              <div className="text-center py-12 bg-surface border border-border rounded-2xl">
                <p className="text-muted text-sm">Keine Redemittel gefunden.</p>
              </div>
            )
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
