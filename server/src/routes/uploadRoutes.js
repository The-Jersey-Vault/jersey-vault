import express from 'express';
import fs from 'fs';
import sharp from 'sharp';
import upload from '../middlewares/uploadMiddleware.js';
import { uploadFileToR2 } from '../services/r2Service.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', protect, adminOnly, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image provided' });
    }

    const file = req.file;
    const folder = ['products', 'reviews', 'teams'].includes(req.query.folder || req.body?.folder)
      ? (req.query.folder || req.body?.folder)
      : 'products';

    let buffer = file.buffer;
    if (!buffer && file.path) {
      buffer = fs.readFileSync(file.path);
      try {
        fs.unlinkSync(file.path); // Clean up temporary disk upload
      } catch (_) {}
    }

    if (!buffer) {
      return res.status(400).json({ message: 'Unable to process image data' });
    }

    // Decode, validate, cap dimensions, and re-encode to normalized WebP
    let normalizedBuffer;
    try {
      normalizedBuffer = await sharp(buffer, { limitInputPixels: 25000000 })
        .rotate()
        .resize({ width: 2048, height: 2048, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 85 })
        .toBuffer();
    } catch (_imgErr) {
      return res.status(400).json({ message: 'Invalid or corrupted image file' });
    }

    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.webp`;
    const key = `${folder}/${fileName}`;

    const publicUrl = await uploadFileToR2(normalizedBuffer, key, 'image/webp');
    res.json({ url: publicUrl, success: true });
  } catch (error) {
    console.error('Upload Error:', error);
    res.status(500).json({ message: 'An internal server error occurred.' });
  }
});

export default router;
