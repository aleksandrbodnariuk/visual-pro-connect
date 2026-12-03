import { supabase } from '@/integrations/supabase/client';
import { compressImageAsFile } from '@/lib/imageCompression';
import { MAX_POST_PHOTOS, PostPhoto } from './postPhotos';
export async function uploadPostPhotos(photos: PostPhoto[], userId: string, progress: (done: number) => void = () => {}) {
  if (photos.length > MAX_POST_PHOTOS) throw new Error('Максимум 20 фото');
  const paths: string[] = []; const urls: string[] = [];
  const cleanup = async () => { if (paths.length) await supabase.storage.from('posts').remove(paths); };
  try {
    for (const photo of photos) {
      if (!photo.file) { urls.push(photo.url); continue; }
      const file = photo.file.type === 'image/gif' ? photo.file : await compressImageAsFile(photo.file, 'post');
      const path = `${userId}/photo-${crypto.randomUUID()}.${file.type === 'image/webp' ? 'webp' : file.name.split('.').pop()}`;
      const { error } = await supabase.storage.from('posts').upload(path, file, { contentType: file.type, cacheControl: '86400' });
      if (error) throw error;
      paths.push(path); urls.push(supabase.storage.from('posts').getPublicUrl(path).data.publicUrl);
      progress(urls.length);
    }
    return { urls, cleanup };
  } catch (error) { await cleanup(); throw error; }
}
