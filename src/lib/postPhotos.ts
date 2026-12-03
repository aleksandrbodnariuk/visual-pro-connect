export const MAX_POST_PHOTOS = 20;
export const MAX_PHOTO_BYTES = 50 * 1024 * 1024;
export interface PostPhoto { id: string; url: string; file?: File }
export function postPhotoUrls(urls?: string[] | null, legacy?: string | null): string[] {
  if (urls?.length) return urls.filter(Boolean);
  return legacy && /\.(jpe?g|png|gif|webp|svg)(\?|$)/i.test(legacy) ? [legacy] : [];
}
export const hiddenPhotoCount = (total: number) => Math.max(0, total - 5);
export function movePhoto<T>(items: T[], from: number, to: number): T[] {
  if (from < 0 || to < 0 || from >= items.length || to >= items.length) return items;
  const result = [...items]; const [item] = result.splice(from, 1); result.splice(to, 0, item); return result;
}
export function validatePostPhoto(file: Pick<File, 'type' | 'size' | 'name'>): string | null {
  if (!file.type.startsWith('image/') || /\.(heic|heif)$/i.test(file.name)) return 'Оберіть фото JPEG, PNG, WebP або GIF';
  if (file.size > MAX_PHOTO_BYTES) return 'Максимальний розмір фото — 50 МБ';
  return null;
}
