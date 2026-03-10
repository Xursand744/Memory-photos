import { useEffect, useState, useCallback } from 'react';
import { photosApi } from '../services/api';
import type { Photo } from '../types';
import PhotoCard from '../components/PhotoCard';
import { SkeletonGallery } from '../components/Skeleton';

export default function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (pageNum: number, append: boolean) => {
    if (pageNum === 1) setLoading(true);
    else setLoadingMore(true);
    setError(null);
    try {
      const { data } = await photosApi.getPhotos(pageNum, 12);
      if (append) {
        setPhotos((prev) => [...prev, ...data.photos]);
      } else {
        setPhotos(data.photos);
      }
      setTotalPages(data.pagination.totalPages);
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setError(ax.response?.data?.message || 'Failed to load gallery');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    load(1, false);
  }, [load]);

  const loadMore = () => {
    if (page < totalPages && !loadingMore) {
      const next = page + 1;
      setPage(next);
      load(next, true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[var(--color-ink)] mb-6">Gallery</h1>
      {loading && <SkeletonGallery count={12} />}
      {error && (
        <p className="text-[var(--color-rose)] py-8 text-center">{error}</p>
      )}
      {!loading && !error && photos.length === 0 && (
        <p className="text-[var(--color-slate)] py-12 text-center">No photos yet.</p>
      )}
      {!loading && !error && photos.length > 0 && (
        <>
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {photos.map((photo) => (
              <PhotoCard key={photo._id} photo={photo} />
            ))}
          </div>
          {page < totalPages && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="px-8 py-3 rounded-xl bg-[var(--color-sage)] text-white font-medium hover:opacity-90 disabled:opacity-60 transition"
              >
                {loadingMore ? 'Loading...' : 'Load more'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
