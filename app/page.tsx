'use client';

import { useState } from 'react';
import UploadForm from '@/components/UploadForm';
import FileList from '@/components/FileList';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-zinc-900 dark:to-zinc-800">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 sm:mb-4 px-2">
            Medical Reports Manager
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto px-4">
            Securely upload and manage your medical reports with organized file management
          </p>
        </header>

        {/* Upload Section */}
        <section className="mb-8 sm:mb-12 lg:mb-16 flex justify-center">
          <UploadForm onUploadSuccess={handleUploadSuccess} />
        </section>

        {/* Files List Section */}
        <section className="flex justify-center">
          <FileList refresh={refreshKey} />
        </section>
      </div>
    </div>
  );
}
