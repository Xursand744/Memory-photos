import type { Photo } from '../types';
import { Link } from 'react-router-dom';

function formatDate(s: string) {
  return new Date(s).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function PhotoCard({ photo }: { photo: Photo }) {
  const username = typeof photo.userId === 'object' ? photo.userId?.username : 'Unknown';
  const likeCount = Array.isArray(photo.likes) ? photo.likes.length : 0;

  return (
    <Link
      to={`/memory/${photo._id}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-sm border border-[var(--color-sand)] hover:shadow-md hover:border-[var(--color-sage)]/40 transition"
    >
      <div className="aspect-[4/5] overflow-hidden bg-[var(--color-sand)]">
        <img
          src={photo.imageUrl}
          alt={photo.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-[var(--color-ink)] truncate">{photo.title}</h3>
        <p className="text-sm text-[var(--color-slate)] mt-0.5">
          by {username} · {formatDate(photo.createdAt)}
        </p>
        {likeCount > 0 && (
          <p className="text-sm text-[var(--color-rose)] mt-1">{likeCount} likes</p>
        )}
      </div>
    </Link>
  );
}
