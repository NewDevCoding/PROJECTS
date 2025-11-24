'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { actionData } from '@/data/actions';
import Card from '@/components/Card';

export default function ActionsPage() {
  const [search, setSearch] = useState('');

  const filteredActions = useMemo(() => {
    if (!search) return actionData;
    return actionData.filter(action =>
      action.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Actions</h1>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Search For Action Info
        </label>
        <input
          type="search"
          placeholder="Type something to search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
        />
      </div>

      <div className="mb-4 text-gray-600">
        Showing {filteredActions.length} action{filteredActions.length !== 1 ? 's' : ''}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredActions.map((action) => (
          <Link
            key={action.id}
            href={`/actions/${action.id}`}
            className="block"
          >
            <Card image={action.image} name={action.name} />
          </Link>
        ))}
      </div>

      {filteredActions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No actions found matching your search.</p>
        </div>
      )}
    </div>
  );
}


