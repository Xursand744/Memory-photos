import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Photo from '../models/Photo.js';
import { compressImage, getUploadsPath } from '../middleware/upload.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }
    const { title, description } = req.body;
    if (!title?.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const uploadsDir = getUploadsPath();
    await fs.mkdir(uploadsDir, { recursive: true });

    const filename = `mem-${Date.now()}-${req.user._id}.jpg`;
    const filepath = path.join(uploadsDir, filename);
    const compressed = await compressImage(req.file.buffer);
    await fs.writeFile(filepath, compressed);

    const imageUrl = `/uploads/${filename}`;
    const photo = await Photo.create({
      imageUrl,
      title: title.trim(),
      description: (description || '').trim(),
      userId: req.user._id,
      likes: [],
    });

    const populated = await Photo.findById(photo._id).populate('userId', 'username');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Upload failed' });
  }
};

export const getPhotos = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(24, Math.max(6, parseInt(req.query.limit, 10) || 12));
    const skip = (page - 1) * limit;
    let filter = {};
    if (req.query.userId) {
      try {
        filter = { userId: new mongoose.Types.ObjectId(req.query.userId) };
      } catch (_) {
        filter = { userId: req.query.userId };
      }
    }

    const [photos, total] = await Promise.all([
      Photo.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('userId', 'username')
        .lean(),
      Photo.countDocuments(filter),
    ]);

    res.json({
      photos,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error('getPhotos error:', err);
    res.status(500).json({ message: err.message || 'Failed to fetch photos' });
  }
};

export const getPhotoById = async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id)
      .populate('userId', 'username')
      .lean();
    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }
    res.json(photo);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch photo' });
  }
};

export const deletePhoto = async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }
    if (photo.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own photos' });
    }

    const uploadsDir = path.join(__dirname, '..', process.env.UPLOAD_DIR || 'uploads');
    const filename = photo.imageUrl.replace('/uploads/', '');
    const filepath = path.join(uploadsDir, filename);
    await fs.unlink(filepath).catch(() => {});

    await Photo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Photo deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Delete failed' });
  }
};

export const likePhoto = async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    const userId = req.user._id;
    const index = photo.likes.indexOf(userId);
    if (index === -1) {
      photo.likes.push(userId);
    } else {
      photo.likes.splice(index, 1);
    }
    await photo.save();

    const updated = await Photo.findById(photo._id)
      .populate('userId', 'username')
      .lean();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Like failed' });
  }
};
