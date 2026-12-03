import { describe, expect, it } from 'vitest';
import { MAX_POST_PHOTOS, MAX_PHOTO_BYTES, hiddenPhotoCount, movePhoto, postPhotoUrls, validatePostPhoto } from './postPhotos';
describe('post photos', () => {
 it('limits posts to twenty photos', () => expect(MAX_POST_PHOTOS).toBe(20));
 it('allows 50 MB and rejects larger photos', () => { expect(MAX_PHOTO_BYTES).toBe(52428800); expect(validatePostPhoto({ name: 'x.jpg', type: 'image/jpeg', size: 52428800 })).toBeNull(); expect(validatePostPhoto({ name: 'x.jpg', type: 'image/jpeg', size: 52428801 })).not.toBeNull(); });
 it('shows two hidden photos for seven and three for eight', () => { expect(hiddenPhotoCount(7)).toBe(2); expect(hiddenPhotoCount(8)).toBe(3); expect(hiddenPhotoCount(5)).toBe(0); });
 it('preserves legacy photos without treating audio as a photo', () => { expect(postPhotoUrls([], 'https://x/photo.webp')).toEqual(['https://x/photo.webp']); expect(postPhotoUrls([], 'https://x/song.mp3')).toEqual([]); });
 it('preserves selected order and moves only the selected photo', () => { expect(postPhotoUrls(['b', 'a'], 'c')).toEqual(['b', 'a']); expect(movePhoto(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']); });
});
