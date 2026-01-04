import { NextResponse } from 'next/server';
import { UTApi } from 'uploadthing/server';

export async function GET() {
  try {
    const utapi = new UTApi();
    
    // List all uploaded files
    const files = await utapi.listFiles();

    return NextResponse.json({
      success: true,
      files: files.files.map(file => ({
        id: file.key,
        name: file.name,
        size: file.size.toString(),
        url: `https://utfs.io/f/${file.key}`,
        uploadedAt: file.uploadedAt,
      })),
    });
  } catch (error) {
    console.error('Fetch files error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch files', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
