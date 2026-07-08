'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { themes } from '@/data/themes';
import { ThemeCard } from '@/components/features/ThemeCard';
import { SearchBar } from '@/components/features/SearchBar';
import { categoryLabels } from '@/lib/utils';
import { FilterIcon } from '@/components/ui/icons';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.02,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 18 } },
};

export default function ThemenExplorer() {
  const { themesLearned, showTranslations } = useAppStore();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(themes.map((t) => t.category)))];

  const filteredThemes = themes.filter((t) => {
    const matchesSearch =
      t.titleDe.toLowerCase().includes(search.toLowerCase()) ||
      t.titleId.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toString() === search;

    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-5xl mx-auto px-4 py-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
            Themen Explorer ({themes.length})
          </h1>
          <p className="text-muted text-xs md:text-sm mt-0.5">
            Argumente (Vorteile & Nachteile) für das Sprechen und Schreiben lernen.
          </p>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Nach Thema suchen..." />
      </div>

      {/* Category filters - Wrapped to prevent cut-off elements on desktop/mobile */}
      <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-border/10 pb-4">
        <div className="flex items-center space-x-1.5 text-muted text-xs font-semibold mr-2">
          <FilterIcon className="h-4 w-4" />
          <span>Kategorie:</span>
        </div>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
                isActive
                  ? 'bg-primary text-white border-primary'
                  : 'bg-surface text-foreground border-border hover:border-primary/20'
              }`}
            >
              {cat === 'all' ? 'Alle Themen' : categoryLabels[cat] || cat}
            </button>
          );
        })}
      </div>

      {/* Grid of themes */}
      <AnimatePresence mode="popLayout">
        {filteredThemes.length > 0 ? (
          <motion.div
            key={selectedCategory + '-' + search}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredThemes.map((t) => (
              <motion.div variants={itemVariants} key={t.id} layout className="h-full">
                <ThemeCard
                  id={t.id}
                  titleDe={t.titleDe}
                  titleId={t.titleId}
                  category={t.category}
                  isLearned={themesLearned.includes(t.id.toString())}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-surface border border-border rounded-2xl"
          >
            <p className="text-muted text-sm md:text-base">
              Keine Themen entsprechen deiner Suche.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
