'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { themes } from '@/data/themes';
import { ThemeCard } from '@/components/features/ThemeCard';
import { SearchBar } from '@/components/features/SearchBar';
import { categoryLabels } from '@/lib/utils';
import { FilterIcon } from '@/components/ui/icons';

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
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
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

      {/* Category filters */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6 border-b border-border/10 scrollbar-none">
        <div className="flex items-center space-x-1.5 text-muted text-xs font-semibold mr-2 flex-shrink-0">
          <FilterIcon className="h-4 w-4" />
          <span>Kategorie:</span>
        </div>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border flex-shrink-0 ${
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
      {filteredThemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredThemes.map((t) => (
            <ThemeCard
              key={t.id}
              id={t.id}
              titleDe={t.titleDe}
              titleId={t.titleId}
              category={t.category}
              isLearned={themesLearned.includes(t.id.toString())}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-surface border border-border rounded-2xl">
          <p className="text-muted text-sm md:text-base">
            Keine Themen entsprechen deiner Suche.
          </p>
        </div>
      )}
    </div>
  );
}
