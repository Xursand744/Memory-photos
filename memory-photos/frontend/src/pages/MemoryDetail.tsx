import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { photosApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import type { Photo } from '../types';
import { SkeletonDetail } from '../components/Skeleton';

function formatDate(s: string) {
  return new Date(s).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function MemoryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [liking, setLiking] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    photosApi
      .getPhoto(id)
      .then((res) => setPhoto(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Photo not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleLike = async () => {
    if (!user || !photo || liking) return;
    setLiking(true);
    try {
      const { data } = await photosApi.like(photo._id);
      setPhoto(data);
    } finally {
      setLiking(false);
    }
  };

  const handleDelete = async () => {
    if (!user || !photo || deleting) return;
    if (photo.userId._id !== user._id) return;
    if (!window.confirm('Delete this memory?')) return;
    setDeleting(true);
    try {
      await photosApi.delete(photo._id);
      navigate('/gallery');
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setError(ax.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-8"><SkeletonDetail /></div>;
  if (error || !photo) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-[var(--color-rose)]">{error || 'Photo not found'}</p>
        <button
          type="button"
          onClick={() => navigate('/gallery')}
          className="mt-4 px-6 py-2 rounded-xl bg-[var(--color-sand)] text-[var(--color-ink)]"
        >
          Back to gallery
        </button>
      </div>
    );
  }

  const username = photo.userId?.username ?? 'Unknown';
  const isOwner = user && photo.userId._id === user._id;
  const liked = user && Array.isArray(photo.likes) && photo.likes.includes(user._id);
  const likeCount = Array.isArray(photo.likes) ? photo.likes.length : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="rounded-2xl overflow-hidden bg-white shadow border border-[var(--color-sand)]">
        <div className="aspect-auto max-h-[70vh] bg-[var(--color-sand)]">
          <img
            src={photo.imageUrl}
            alt={photo.title}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-[var(--color-ink)]">{photo.title}</h1>
          <p className="text-[var(--color-slate)] mt-1">
            by {username} · {formatDate(photo.createdAt)}
          </p>
          {photo.description && (
            <p className="mt-4 text-[var(--color-ink)]">{photo.description}</p>
          )}
          <div className="flex items-center gap-4 mt-6">
            {user && (
              <button
                type="button"
                onClick={handleLike}
                disabled={liking}
                className={`px-4 py-2 rounded-xl font-medium transition ${
                  liked
                    ? 'bg-[var(--color-rose)]/30 text-[var(--color-rose)]'
                    : 'bg-[var(--color-sand)] text-[var(--color-ink)] hover:bg-[var(--color-sage)]/30'
                }`}
              >
                {liked ? '♥ Liked' : '♡ Like'} ({likeCount})
              </button>
            )}
            {!user && likeCount > 0 && (
              <span className="text-[var(--color-slate)]">{likeCount} likes</span>
            )}
            {isOwner && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            )}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mt-6 px-6 py-2 rounded-xl bg-[var(--color-sand)] text-[var(--color-ink)] hover:bg-[var(--color-sage)]/30 transition"
      >
        ← Back
      </button>
    </div>
  );
}
