import { NextRequest, NextResponse } from 'next/server';
import { UTApi } from 'uploadthing/server';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const utapi = new UTApi();
    
    // Await params in Next.js 15
    const { id } = await params;
    const fileKey = id;

    // Delete file from UploadThing
    const result = await utapi.deleteFiles(fileKey);

    return NextResponse.json({
      success: true,
      message: 'File deleted successfully',
      result,
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { error: 'Failed to delete file', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
