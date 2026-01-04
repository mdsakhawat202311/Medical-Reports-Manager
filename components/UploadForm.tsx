'use client';

import { UploadDropzone } from '@/lib/uploadthing-components';
import { useState } from 'react';

interface UploadFormProps {
  onUploadSuccess: () => void;
}

export default function UploadForm({ onUploadSuccess }: UploadFormProps) {
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  return (
    <div className="w-full max-w-xl px-2 sm:px-0">
      <UploadDropzone
        endpoint="medicalReportUploader"
        onClientUploadComplete={(res: any) => {
          if (res) {
            setMessage({ 
              type: 'success', 
              text: `${res[0].name} uploaded successfully!` 
            });
            onUploadSuccess();
          }
        }}
        onUploadError={(error: Error) => {
          setMessage({ 
            type: 'error', 
            text: `Upload failed: ${error.message}` 
          });
        }}
        config={{
          mode: "auto",
        }}
        appearance={{
          container: "border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-4 sm:p-6 md:p-8 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors",
          uploadIcon: "text-zinc-400 w-12 h-12 sm:w-16 sm:h-16",
          label: "text-zinc-900 dark:text-zinc-50 font-medium text-sm sm:text-base",
          allowedContent: "text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm",
          button: "bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base ut-ready:bg-blue-600 ut-uploading:bg-zinc-400 ut-uploading:cursor-not-allowed",
        }}
      />

      {message && (
        <div
          className={`mt-4 p-3 sm:p-4 rounded-lg text-sm sm:text-base ${
            message.type === 'success'
              ? 'bg-green-50 dark:bg-green-950 text-green-800 dark:text-green-200'
              : 'bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-200'
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
