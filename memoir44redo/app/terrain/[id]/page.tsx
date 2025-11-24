'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { terrainData } from '@/data/terrain';

export default function TerrainDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const terrain = terrainData.find(t => t.id === id);

  if (!terrain) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Terrain Not Found</h1>
        <p className="text-gray-600 mb-8">The terrain type you're looking for doesn't exist.</p>
        <Link
          href="/terrain"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Back to Terrain
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/terrain"
        className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block"
      >
        ← Back to Terrain
      </Link>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{terrain.name}</h1>
        <div className="relative w-full max-w-4xl mx-auto aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
          <Image
            src={terrain.image}
            alt={terrain.name}
            fill
            className="object-contain"
            priority
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}

