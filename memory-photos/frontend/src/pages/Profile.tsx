import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usersApi, photosApi } from '../services/api';
import type { User } from '../types';
import type { Photo } from '../types';
import PhotoCard from '../components/PhotoCard';
import { SkeletonGallery } from '../components/Skeleton';

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([usersApi.getProfile(), photosApi.getMyPhotos(1, 24)])
      .then(([profileRes, photosRes]) => {
        setUser(profileRes.data);
        setPhotos(photosRes.data.photos);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load profile');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="h-24 rounded-2xl bg-[var(--color-sand)]/50 animate-pulse mb-8" />
        <SkeletonGallery count={6} />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <p className="text-[var(--color-rose)]">{error || 'Profile not found'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="rounded-2xl bg-white p-6 shadow border border-[var(--color-sand)] mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-ink)]">{user.username}</h1>
        <p className="text-[var(--color-slate)] mt-1">{user.email}</p>
        <Link
          to="/upload"
          className="inline-block mt-4 px-6 py-2 rounded-xl bg-[var(--color-sage)] text-white font-medium hover:opacity-90 transition"
        >
          Upload a memory
        </Link>
      </div>
      <h2 className="text-xl font-semibold text-[var(--color-ink)] mb-4">Your memories</h2>
      {photos.length === 0 ? (
        <p className="text-[var(--color-slate)] py-8">You haven't uploaded any photos yet.</p>
      ) : (
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {photos.map((photo) => (
            <PhotoCard key={photo._id} photo={photo} />
          ))}
        </div>
      )}
    </div>
  );
}
