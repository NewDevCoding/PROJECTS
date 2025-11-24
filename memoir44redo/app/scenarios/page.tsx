'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { scenarios } from '@/data/scenarios';
import Card from '@/components/Card';

export default function ScenariosPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [randomScenario, setRandomScenario] = useState<typeof scenarios[0] | null>(null);

  const filteredScenarios = useMemo(() => {
    let filtered = scenarios;

    if (filter !== 'all') {
      filtered = filtered.filter(s => s.filter === filter);
    }

    if (search) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  }, [filter, search]);

  const filterOptions = [
    { value: 'all', label: 'All Scenarios' },
    { value: 'Base Game', label: 'Base Game' },
    { value: 'Eastern Front', label: 'Eastern Front' },
    { value: 'Mediterranean Theater', label: 'Mediterranean Theater' },
    { value: 'Pacific Theater', label: 'Pacific Theater' },
    { value: 'Terrain Pack', label: 'Terrain Pack' },
    { value: 'Equipment Pack', label: 'Equipment Pack' },
  ];

  const handleRandomScenario = () => {
    const random = scenarios[Math.floor(Math.random() * scenarios.length)];
    setRandomScenario(random);
    setFilter('all');
    setSearch('');
  };

  const displayScenarios = randomScenario ? [randomScenario] : filteredScenarios;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Scenarios</h1>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Expansion
            </label>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setRandomScenario(null);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {filterOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Scenarios
            </label>
            <input
              type="search"
              placeholder="Search for a scenario..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setRandomScenario(null);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleRandomScenario}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Pick Random Scenario
            </button>
          </div>
        </div>

        {randomScenario && (
          <div className="mb-4 p-3 bg-purple-100 border border-purple-300 rounded-lg">
            <p className="text-sm text-purple-800">
              Showing random scenario: <strong>{randomScenario.name}</strong>
            </p>
          </div>
        )}
      </div>

      <div className="mb-4 text-gray-600">
        Showing {displayScenarios.length} scenario{displayScenarios.length !== 1 ? 's' : ''}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayScenarios.map((scenario) => (
          <Link
            key={scenario.id}
            href={`/scenarios/${scenario.id}`}
            className="block"
          >
            <Card image={scenario.image} name={scenario.name} />
          </Link>
        ))}
      </div>

      {displayScenarios.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No scenarios found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}


