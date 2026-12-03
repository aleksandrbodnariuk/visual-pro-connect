import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { MAX_POST_PHOTOS, PostPhoto, movePhoto, validatePostPhoto } from '@/lib/postPhotos';
export function usePostPhotos() {
  const [photos, setPhotos] = useState<PostPhoto[]>([]);
  const owned = useRef(new Set<string>());
  useEffect(() => () => { owned.current.forEach(url => URL.revokeObjectURL(url)); }, []);
  const add = (files: File[]) => {
    if (photos.length + files.length > MAX_POST_PHOTOS) { toast.error('Максимум 20 фото в дописі'); return; }
    const error = files.map(validatePostPhoto).find(Boolean);
    if (error) { toast.error(error); return; }
    const entries = files.map(file => { const url = URL.createObjectURL(file); owned.current.add(url); return { id: crypto.randomUUID(), url, file }; });
    setPhotos(prev => [...prev, ...entries]);
  };
  const reset = (urls: string[] = []) => { owned.current.forEach(url => URL.revokeObjectURL(url)); owned.current.clear(); setPhotos(urls.map(url => ({ id: crypto.randomUUID(), url }))); };
  return { photos, add, reset, remove: (id: string) => setPhotos(prev => prev.filter(p => p.id !== id)), move: (from: number, to: number) => setPhotos(prev => movePhoto(prev, from, to)), replace: (id: string, file: File) => { const url = URL.createObjectURL(file); owned.current.add(url); setPhotos(prev => prev.map(p => p.id === id ? { id, file, url } : p)); } };
}
