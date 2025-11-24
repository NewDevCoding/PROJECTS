'use client';

import { useState, useEffect, useRef } from 'react';

// Declare pdfjsLib type for TypeScript
declare global {
  interface Window {
    pdfjsLib: any;
  }
}

interface PDFViewerProps {
  pdfUrl: string;
}

export default function PDFViewer({ pdfUrl }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [currentZoom, setCurrentZoom] = useState(1.0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<any>(null);

  const loadPDF = async () => {
    if (!window.pdfjsLib) return;

    try {
      setLoading(true);
      setError(null);

      // Fetch PDF as array buffer
      const response = await fetch(pdfUrl);
      const arrayBuffer = await response.arrayBuffer();
      const typedArray = new Uint8Array(arrayBuffer);

      const pdf = await window.pdfjsLib.getDocument({ data: typedArray }).promise;
      pdfDocRef.current = pdf;
      setNumPages(pdf.numPages);
      setPageNumber(1);
      setCurrentZoom(1.0);
      setLoading(false);
    } catch (err) {
      console.error('Error loading PDF:', err);
      setError('Error loading PDF. Please make sure it is a valid PDF file.');
      setLoading(false);
    }
  };

  // Initialize PDF.js worker and load PDF
  useEffect(() => {
    const checkAndLoad = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        if (pdfUrl) {
          loadPDF();
        }
      } else {
        // Wait a bit and try again if script hasn't loaded yet
        setTimeout(checkAndLoad, 100);
      }
    };

    checkAndLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdfUrl]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (pdfDocRef.current) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          if (pageNumber > 1) {
            setPageNumber((prev) => prev - 1);
          }
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          if (pageNumber < (numPages || 1)) {
            setPageNumber((prev) => prev + 1);
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pageNumber, numPages]);

  // Render page when page number or zoom changes
  useEffect(() => {
    if (pdfDocRef.current && canvasRef.current) {
      renderPage();
    }
  }, [pageNumber, currentZoom, numPages]);

  const renderPage = async () => {
    if (!pdfDocRef.current || !canvasRef.current) return;

    try {
      const page = await pdfDocRef.current.getPage(pageNumber);
      const viewport = page.getViewport({ scale: currentZoom });
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      const renderContext = {
        canvasContext: ctx,
        viewport: viewport,
      };

      await page.render(renderContext).promise;
    } catch (err) {
      console.error('Error rendering page:', err);
      setError('Error rendering PDF page.');
    }
  };

  const goToPrevPage = () => {
    if (pageNumber > 1) {
      setPageNumber((prev) => prev - 1);
    }
  };

  const goToNextPage = () => {
    if (pageNumber < (numPages || 1)) {
      setPageNumber((prev) => prev + 1);
    }
  };

  const zoomIn = () => {
    setCurrentZoom((prev) => Math.min(3.0, prev + 0.25));
  };

  const zoomOut = () => {
    setCurrentZoom((prev) => Math.max(0.5, prev - 0.25));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] min-h-[600px]">
      {/* Controls */}
      <div className="bg-gray-100 border-b border-gray-300 px-4 py-3 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={goToPrevPage}
            disabled={pageNumber <= 1}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="text-gray-700 font-medium">
            Page {pageNumber} of {numPages || '--'}
          </span>
          <button
            onClick={goToNextPage}
            disabled={pageNumber >= (numPages || 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={zoomOut}
            disabled={currentZoom <= 0.5}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            -
          </button>
          <span className="text-gray-700 font-medium min-w-[60px] text-center">
            {Math.round(currentZoom * 100)}%
          </span>
          <button
            onClick={zoomIn}
            disabled={currentZoom >= 3.0}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* PDF Display */}
      <div className="flex-1 overflow-auto bg-gray-800 p-4 flex justify-center">
        {loading && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-white">Loading PDF...</p>
            </div>
          </div>
        )}
        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg">
              <p className="font-semibold mb-2">Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}
        {!loading && !error && (
          <div className="bg-white shadow-2xl">
            <canvas ref={canvasRef} className="block" />
          </div>
        )}
      </div>
    </div>
  );
}

