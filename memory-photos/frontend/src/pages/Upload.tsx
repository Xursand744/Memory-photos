import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { photosApi } from '../services/api';

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select an image');
      return;
    }
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', title.trim());
      formData.append('description', description.trim());
      const { data } = await photosApi.upload(formData);
      navigate(`/memory/${data._id}`);
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setError(ax.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[var(--color-ink)] mb-6">Upload a memory</h1>
      <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow border border-[var(--color-sand)] space-y-4">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-xl p-3">{error}</p>
        )}
        <div>
          <label className="block text-sm font-medium text-[var(--color-slate)] mb-1">
            Image
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[var(--color-sand)] file:text-[var(--color-ink)]"
          />
        </div>
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-[var(--color-slate)] mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={100}
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:ring-2 focus:ring-[var(--color-sage)]/50 focus:border-[var(--color-sage)] outline-none"
            placeholder="Summer trip 2024"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-[var(--color-slate)] mb-1">
            Description (optional)
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-sand)] focus:ring-2 focus:ring-[var(--color-sage)]/50 focus:border-[var(--color-sage)] outline-none resize-none"
            placeholder="What makes this moment special?"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-[var(--color-sage)] text-white font-medium hover:opacity-90 disabled:opacity-60 transition"
        >
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
}
