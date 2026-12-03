import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PhotoViewer } from '@/components/media/PhotoViewer';
import { hiddenPhotoCount } from '@/lib/postPhotos';
import { cn } from '@/lib/utils';
export function PostMediaCollage({ urls, postId }: { urls: string[]; postId: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const [portrait, setPortrait] = useState(false);
  const count = Math.min(urls.length, 5);
  if (!count) return null;
  return <>
    <div className={cn('post-photo-collage grid gap-0.5 overflow-hidden bg-background', count === 1 ? 'grid-cols-1' : count >= 5 ? 'grid-cols-6 aspect-[6/5]' : count === 3 && portrait ? 'grid-cols-2 grid-rows-2 aspect-[4/3]' : 'grid-cols-2', count === 2 && 'aspect-[2/1]', count === 3 && !portrait && 'aspect-[4/3] grid-rows-2', count === 4 && 'aspect-square grid-rows-2')}>
      {urls.slice(0, 5).map((url, i) => <Button key={`${url}-${i}`} type="button" variant="ghost" onClick={() => setIndex(i)} aria-label={`Відкрити фото ${i + 1} з ${urls.length}`} className={cn('relative block h-full w-full min-w-0 overflow-hidden rounded-none p-0 hover:bg-transparent', count >= 5 && (i < 2 ? 'col-span-3' : 'col-span-2'), count === 3 && i === 0 && (portrait ? 'row-span-2' : 'col-span-2'))}>
        <img src={url} alt={`Фото ${i + 1}`} loading="lazy" decoding="async" onLoad={e => { if (i === 0) setPortrait(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth); }} className={cn('w-full', count === 1 ? 'max-h-[600px] object-contain' : 'absolute inset-0 h-full object-cover')} />
        {i === 4 && hiddenPhotoCount(urls.length) > 0 && <span className="photo-count-overlay absolute inset-0 flex items-center justify-center text-3xl font-semibold">+{hiddenPhotoCount(urls.length)}</span>}
      </Button>)}
    </div>
    <PhotoViewer photos={urls.map((url, i) => ({ id: `${postId}-${i}`, postId, media_url: url, isPost: true }))} index={index} onIndexChange={setIndex} />
  </>;
}
