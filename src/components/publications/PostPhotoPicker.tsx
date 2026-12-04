import { useRef, useState } from 'react';
import { ImagePlus, X, ChevronLeft, ChevronRight, Crop } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ImageCropEditor } from '@/components/ui/ImageCropEditor';
import { dataUrlToBlob, OUTPUT_FORMAT } from '@/lib/imageCompression';
import { usePostPhotos } from '@/hooks/usePostPhotos';
export function PostPhotoPicker({ state, disabled = false, onAdd }: { state: ReturnType<typeof usePostPhotos>; disabled?: boolean; onAdd?: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const photo = state.photos.find(p => p.id === editing);
  return <div className="min-w-0 space-y-2 mt-3">
    <input ref={input} type="file" accept="image/*" multiple className="hidden" disabled={disabled} onChange={e => { onAdd?.(); void state.add(Array.from(e.target.files || [])); e.target.value = ''; }} />
    <div className="flex items-center justify-between gap-2"><Button type="button" variant="outline" className="min-h-11" disabled={disabled || state.photos.length >= 20} onClick={() => input.current?.click()}><ImagePlus className="h-4 w-4 mr-2" />Додати фото</Button><span className="text-sm text-muted-foreground">{state.photos.length}/20</span></div>
    {state.photos.length > 0 && <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{state.photos.map((p, i) => <div key={p.id} className="min-w-0 overflow-hidden rounded-md border bg-muted">
      <div className="relative aspect-square"><img src={p.url} alt={`Фото ${i + 1}`} className="h-full w-full object-cover" /><Button type="button" variant="secondary" size="icon" className="absolute top-1 right-1 h-11 w-11" disabled={disabled} onClick={() => state.remove(p.id)} title="Видалити фото" aria-label={`Видалити фото ${i + 1}`}><X className="h-4 w-4" /></Button></div>
      <div className="flex justify-between bg-card"><Button type="button" variant="ghost" size="icon" className="h-11 w-11" disabled={disabled || i === 0} onClick={() => state.move(i, i - 1)} title="Перемістити раніше"><ChevronLeft className="h-4 w-4" /></Button><Button type="button" variant="ghost" size="icon" className="h-11 w-11" disabled={disabled} onClick={() => setEditing(p.id)} title="Кадрувати фото"><Crop className="h-4 w-4" /></Button><Button type="button" variant="ghost" size="icon" className="h-11 w-11" disabled={disabled || i === state.photos.length - 1} onClick={() => state.move(i, i + 1)} title="Перемістити пізніше"><ChevronRight className="h-4 w-4" /></Button></div>
    </div>)}</div>}
    {photo && <ImageCropEditor imageSrc={photo.url} open onClose={() => setEditing(null)} onCropComplete={url => { state.replace(photo.id, new File([dataUrlToBlob(url)], 'photo.webp', { type: OUTPUT_FORMAT })); setEditing(null); }} title="Редагувати фото" />}
  </div>;
}
