import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { photosApi } from '../services/api';
import type { Photo } from '../types';
import PhotoCard from '../components/PhotoCard';
import { SkeletonGallery } from '../components/Skeleton';

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    photosApi
      .getPhotos(1, 6)
      .then((res) => setPhotos(res.data.photos))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="py-16 px-4 text-center bg-gradient-to-b from-[var(--color-sage)]/20 to-transparent">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-4">
          Share Your Memories
        </h1>
        <p className="text-lg text-[var(--color-slate)] max-w-xl mx-auto mb-8">
          Upload your favorite moments. Browse the gallery. Like and discover stories from others.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/gallery"
            className="px-8 py-4 rounded-2xl bg-[var(--color-sage)] text-white font-medium hover:opacity-90 transition"
          >
            Browse Gallery
          </Link>
          <Link
            to="/register"
            className="px-8 py-4 rounded-2xl bg-white border-2 border-[var(--color-sage)] text-[var(--color-ink)] font-medium hover:bg-[var(--color-sage)]/10 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold text-[var(--color-ink)] mb-6">Latest memories</h2>
        {loading && <SkeletonGallery count={6} />}
        {error && (
          <p className="text-[var(--color-rose)] py-8 text-center">{error}</p>
        )}
        {!loading && !error && photos.length === 0 && (
          <p className="text-[var(--color-slate)] py-12 text-center">
            No memories yet. Be the first to upload!
          </p>
        )}
        {!loading && !error && photos.length > 0 && (
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {photos.map((photo) => (
              <PhotoCard key={photo._id} photo={photo} />
            ))}
          </div>
        )}
        {!loading && photos.length > 0 && (
          <div className="text-center mt-8">
            <Link
              to="/gallery"
              className="inline-block px-6 py-3 rounded-xl bg-[var(--color-sand)] text-[var(--color-ink)] hover:bg-[var(--color-sage)]/30 transition"
            >
              View all
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
