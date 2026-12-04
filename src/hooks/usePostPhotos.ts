import { useState } from 'react';
import { toast } from 'sonner';
import { MAX_POST_PHOTOS, PostPhoto, movePhoto, validatePostPhoto } from '@/lib/postPhotos';
const readPhoto = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error('Не вдалося відкрити фото')); reader.readAsDataURL(file);
});
export function usePostPhotos() {
  const [photos, setPhotos] = useState<PostPhoto[]>([]);
  const add = async (files: File[]) => {
    if (photos.length + files.length > MAX_POST_PHOTOS) { toast.error('Максимум 20 фото в дописі'); return; }
    const error = files.map(validatePostPhoto).find(Boolean);
    if (error) { toast.error(error); return; }
    try {
      const entries: PostPhoto[] = [];
      for (const file of files) entries.push({ id: crypto.randomUUID(), url: await readPhoto(file), file });
      setPhotos(prev => prev.length + entries.length <= MAX_POST_PHOTOS ? [...prev, ...entries] : prev);
    } catch { toast.error('Не вдалося відкрити фото'); }
  };
  const reset = (urls: string[] = []) => setPhotos(urls.map(url => ({ id: crypto.randomUUID(), url })));
  return { photos, add, reset, remove: (id: string) => setPhotos(prev => prev.filter(p => p.id !== id)), move: (from: number, to: number) => setPhotos(prev => movePhoto(prev, from, to)), replace: async (id: string, file: File) => { try { const url = await readPhoto(file); setPhotos(prev => prev.map(p => p.id === id ? { id, file, url } : p)); } catch { toast.error('Не вдалося відкрити фото'); } } };
}
