'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { troopData } from '@/data/troops';

export default function TroopDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const troop = troopData.find(t => t.id === id);

  if (!troop) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Troop Not Found</h1>
        <p className="text-gray-600 mb-8">The troop type you're looking for doesn't exist.</p>
        <Link
          href="/troops"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Back to Troops
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/troops"
        className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block"
      >
        ← Back to Troops
      </Link>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{troop.name}</h1>
        <div className="relative w-full max-w-4xl mx-auto aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
          <Image
            src={troop.image}
            alt={troop.name}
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

