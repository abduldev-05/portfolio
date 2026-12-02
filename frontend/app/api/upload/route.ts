import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const uploadType = ((formData.get('type') as string) || 'project').toLowerCase();

    if (!file) {
      return NextResponse.json(
        { status: 'error', message: 'No file provided' },
        { status: 400 }
      );
    }

    const mimeType = (file.type || '').toLowerCase();
    const origName = file.name || 'uploaded-file';
    const rawExt = path.extname(origName).replace('.', '').toLowerCase();
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (uploadType === 'resume' || uploadType === 'cv' || mimeType === 'application/pdf' || rawExt === 'pdf') {
      if (mimeType !== 'application/pdf' && rawExt !== 'pdf') {
        return NextResponse.json(
          { status: 'error', message: 'Resume upload must be a valid PDF file (.pdf).' },
          { status: 400 }
        );
      }

      const publicDir = path.join(process.cwd(), 'public');
      await mkdir(publicDir, { recursive: true });
      const cvPath = path.join(publicDir, 'cv.pdf');
      await writeFile(cvPath, buffer);

      return NextResponse.json({
        status: 'success',
        url: '/cv.pdf',
        resumeUrl: '/cv.pdf',
        imageUrl: '/cv.pdf',
      });
    }

    const extFromMime = ALLOWED_IMAGE_TYPES[mimeType];
    const validExts = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
    const ext = extFromMime || (validExts.includes(rawExt) ? (rawExt === 'jpeg' ? 'jpg' : rawExt) : null);

    if (!ext) {
      return NextResponse.json(
        { status: 'error', message: 'Unsupported image format. Use PNG, JPG, WEBP, or SVG.' },
        { status: 400 }
      );
    }

    if (uploadType === 'profile') {
      const timestamp = Date.now();
      const imagesDir = path.join(process.cwd(), 'public', 'images');
      await mkdir(imagesDir, { recursive: true });
      const profileFilename = `profile-${timestamp}.${ext}`;
      const versionedPath = path.join(imagesDir, profileFilename);
      const canonicalPath = path.join(imagesDir, 'profile.jpg');

      await writeFile(versionedPath, buffer);
      await writeFile(canonicalPath, buffer);

      return NextResponse.json({
        status: 'success',
        url: `/images/${profileFilename}`,
        avatarUrl: `/images/${profileFilename}`,
        imageUrl: `/images/${profileFilename}`,
      });
    }

    const baseName =
      path
        .basename(origName, path.extname(origName))
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'project-cover';

    const sanitizedFilename = `${baseName}-${Date.now()}.${ext}`;

    try {
      const uploadDir = path.join(process.cwd(), 'public', 'images', 'projects');
      await mkdir(uploadDir, { recursive: true });
      const filePath = path.join(uploadDir, sanitizedFilename);
      await writeFile(filePath, buffer);
      return NextResponse.json({
        status: 'success',
        url: `/images/projects/${sanitizedFilename}`,
        imageUrl: `/images/projects/${sanitizedFilename}`,
      });
    } catch {
      const base64 = buffer.toString('base64');
      const resolvedMime = mimeType || `image/${ext === 'svg' ? 'svg+xml' : ext}`;
      const dataUri = `data:${resolvedMime};base64,${base64}`;
      return NextResponse.json({
        status: 'success',
        url: dataUri,
        imageUrl: dataUri,
      });
    }
  } catch (err: any) {
    return NextResponse.json(
      { status: 'error', message: err?.message || 'File upload failed' },
      { status: 500 }
    );
  }
}
