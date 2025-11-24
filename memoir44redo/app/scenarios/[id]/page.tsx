'use client';

import { useParams } from 'next/navigation';
import { scenarios } from '@/data/scenarios';
import dynamic from 'next/dynamic';

// Dynamically import PDF viewer to avoid SSR issues
const PDFViewer = dynamic(() => import('@/components/PDFViewer'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading PDF...</p>
      </div>
    </div>
  ),
});

export default function ScenarioDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const scenario = scenarios.find(s => s.id === id);

  if (!scenario) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Scenario Not Found</h1>
        <p className="text-gray-600 mb-8">The scenario you're looking for doesn't exist.</p>
        <a
          href="/scenarios"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Back to Scenarios
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <a
          href="/scenarios"
          className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block"
        >
          ← Back to Scenarios
        </a>
        <h1 className="text-3xl font-bold text-gray-900">{scenario.name}</h1>
        <p className="text-gray-600 mt-2">{scenario.filter}</p>
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <PDFViewer pdfUrl={scenario.pdf} />
      </div>
    </div>
  );
}

