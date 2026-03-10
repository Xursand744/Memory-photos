import express from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  uploadPhoto,
  getPhotos,
  getPhotoById,
  deletePhoto,
  likePhoto,
} from '../controllers/photoController.js';

const router = express.Router();
router.post('/upload', protect, upload.single('image'), uploadPhoto);
router.get('/', getPhotos);
router.get('/my', protect, (req, res, next) => {
  req.query.userId = req.user._id.toString();
  next();
}, getPhotos);
router.get('/:id', getPhotoById);
router.delete('/:id', protect, deletePhoto);
router.post('/:id/like', protect, likePhoto);

export default router;
