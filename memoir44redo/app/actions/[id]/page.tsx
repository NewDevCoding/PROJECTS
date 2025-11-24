'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { actionData } from '@/data/actions';

export default function ActionDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const action = actionData.find(a => a.id === id);

  if (!action) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Action Not Found</h1>
        <p className="text-gray-600 mb-8">The action you're looking for doesn't exist.</p>
        <Link
          href="/actions"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Back to Actions
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/actions"
        className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block"
      >
        ← Back to Actions
      </Link>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{action.name}</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
            <Image
              src={action.image}
              alt={`${action.name} - Page 1`}
              fill
              className="object-contain"
              priority
              unoptimized
            />
          </div>
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
            <Image
              src={action.image2}
              alt={`${action.name} - Page 2`}
              fill
              className="object-contain"
              priority
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
}

