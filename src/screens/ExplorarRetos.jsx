import React, { useState, useMemo } from 'react';
import ChallengeCard from '../components/common/ChallengeCard';
import { mockChallenges } from '../data/mockData';

export const ExplorarRetos = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'AWS', 'Node.js', 'Excel', 'Python', 'UX/UI'];

  // Filter challenges based on search query and category chips
  const filteredChallenges = useMemo(() => {
    return mockChallenges.filter((challenge) => {
      const matchesSearch =
        challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        challenge.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        challenge.skills.some((skill) =>
          skill.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === 'Todos' ||
        challenge.skills.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Header and subtitle */}
      <div className="space-y-1">
        <h1 className="font-display font-extrabold text-3xl text-secondary tracking-tighter">
          Retos Disponibles para Ti
        </h1>
        <p className="text-sm text-on-surface-variant">
          Resuelve desafíos, acumula XP y gana credenciales profesionales acreditadas por empresas de primer nivel.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative w-full">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl" aria-hidden="true">
          search
        </span>
        <input
          type="text"
          className="w-full pl-12 pr-4 py-3.5 bg-surface-container-lowest border border-outline-variant rounded-xl font-medium focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all soft-shadow placeholder:text-on-surface-variant/60"
          placeholder="Buscar retos por título, empresa o tecnología (ej: AWS, Node.js)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Horizontal Category Chips */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none" role="tablist" aria-label="Categorías de retos">
        {categories.map((category) => (
          <button
            key={category}
            role="tab"
            aria-selected={selectedCategory === category}
            className={`whitespace-nowrap px-5 py-2 rounded-full font-bold text-xs border transition-all ${
              selectedCategory === category
                ? 'bg-primary text-white border-primary soft-shadow'
                : 'bg-surface-container-low text-on-surface border-outline-variant hover:bg-surface-container-high'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Challenge Grid */}
      {filteredChallenges.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              onClick={() => onNavigate(challenge.id)} // Navigate to DetalleReto
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-surface-container-lowest border border-outline-variant rounded-xl max-w-xl mx-auto space-y-4">
          <span className="material-symbols-outlined text-outline text-5xl">manage_search</span>
          <h3 className="font-display font-bold text-lg text-secondary">No encontramos retos coincidentes</h3>
          <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
            Prueba a buscar otro término o limpia los filtros activos para explorar todas las oportunidades.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todos');
            }}
          >
            Limpiar filtros
          </Button>
        </div>
      )}
    </div>
  );
};

export default ExplorarRetos;
