import { usePostPhotos } from '@/hooks/usePostPhotos';
import { PostPhotoPicker } from '@/components/publications/PostPhotoPicker';
import { uploadPostPhotos } from '@/lib/uploadPostPhotos';
import { postPhotoUrls } from '@/lib/postPhotos';
import React, { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, X, Edit2 } from "lucide-react";
import { toast } from "sonner";
import { uploadToStorage } from "@/lib/storage";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { z } from "zod";
import { ImageCropEditor } from "@/components/ui/ImageCropEditor";
import { compressImageAsFile, dataUrlToBlob, OUTPUT_FORMAT, OUTPUT_EXTENSION } from "@/lib/imageCompression";
import { extractVideoEmbed } from "@/lib/videoEmbed";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { GreetingRecipientPicker, type GreetingRecipient } from "@/components/groups/GreetingRecipientPicker";

const postSchema = z.object({
  content: z.string()
    .max(10000, "Текст публікації не може перевищувати 10000 символів"),
  category: z.string().max(50).optional().nullable()
});

interface EditPublicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  post: {
    id: string;
    content: string;
    media_url?: string | null;
    media_urls?: string[];
    category?: string | null;
    video_orientation?: "vertical" | "horizontal" | null;
    target?: GreetingRecipient | null;
  } | null;
  onSuccess?: () => void;
  /** Show the birthday-person picker (greeting groups only). */
  allowGreeting?: boolean;
}

export function EditPublicationModal({ 
  open, 
  onOpenChange, 
  post,
  onSuccess,
  allowGreeting = false,
}: EditPublicationModalProps) {
  const { user } = useAuth();
  const [recipient, setRecipient] = useState<GreetingRecipient | null>(null);
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [videoOrientation, setVideoOrientation] = useState<"auto" | "vertical" | "horizontal">("auto");
  const [isUpdating, setIsUpdating] = useState(false);
  const photoState = usePostPhotos();
  const [photoProgress, setPhotoProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [keepExistingMedia, setKeepExistingMedia] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Image editor state
  const [showImageEditor, setShowImageEditor] = useState(false);
  const [originalImageSrc, setOriginalImageSrc] = useState<string | null>(null);

  // Синхронізуємо стан при зміні поста
  useEffect(() => {
    if (post && open) {
      photoState.reset(postPhotoUrls(post.media_urls, post.media_url));
      setContent(post.content || "");
      setRecipient(post.target || null);
      setCategory(post.category || "");
      setPreviewUrl(post.media_url || null);
      setSelectedFile(null);
      setKeepExistingMedia(!!post.media_url);
      setVideoOrientation(
        post.video_orientation === "vertical" || post.video_orientation === "horizontal"
          ? post.video_orientation
          : "auto",
      );
    }
  }, [post, open]);

  const handleSubmit = async () => {
    if (!post || isUpdating) return;

    const validation = postSchema.safeParse({ content: content.trim(), category: category || null });
    if (!validation.success) {
      toast.error(validation.error.errors[0]?.message || "Помилка валідації");
      return;
    }

    let uploadedPhotos: Awaited<ReturnType<typeof uploadPostPhotos>> | undefined;
    setPhotoProgress(0);
    setIsUpdating(true);
    
    try {
      if (!user?.id) throw new Error('Увійдіть, щоб зберегти допис');
      uploadedPhotos = await uploadPostPhotos(photoState.photos, user.id, setPhotoProgress);
      const legacyAudio = post.media_url && !postPhotoUrls([], post.media_url).length ? post.media_url : null;
      const mediaUrl = uploadedPhotos.urls[0] || legacyAudio;

      const detectedEmbed = extractVideoEmbed(content);
      const hasVideoEmbed = !!detectedEmbed && detectedEmbed.platform !== "link";

      const updatePayload: any = {
        content: content.trim(),
        category: category || null,
        media_url: mediaUrl,
        media_urls: uploadedPhotos.urls,
        video_orientation: hasVideoEmbed && videoOrientation !== "auto" ? videoOrientation : null,
      };
      if (allowGreeting) updatePayload.target_user_id = recipient?.id ?? null;

      // Оновлюємо публікацію в базі даних
      const { error } = await supabase
        .from('posts')
        .update(updatePayload)
        .eq('id', post.id);

      if (error) {
        console.error('Помилка оновлення публікації:', error);
        throw error;
      }

      toast.success('Публікацію оновлено!');
      onOpenChange(false);
      onSuccess?.();
      
    } catch (error) {
      await uploadedPhotos?.cleanup();
      console.error('Помилка оновлення:', error);
      toast.error('Не вдалося оновити публікацію');
    } finally {
      setIsUpdating(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setKeepExistingMedia(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (!post) return null;

  const isImage = previewUrl && (
    selectedFile?.type.startsWith('image/') || 
    (!selectedFile && (previewUrl.includes('.jpg') || previewUrl.includes('.jpeg') || previewUrl.includes('.png') || previewUrl.includes('.gif') || previewUrl.includes('.webp')))
  );

  return (
    <>
      <Dialog open={open} onOpenChange={o => { if (!isUpdating) onOpenChange(o); }}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Редагувати публікацію</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-content">Текст публікації</Label>
              <Textarea
                id="edit-content"
                placeholder="Поділіться своїми думками..."
                value={content}
                onChange={(e) => setContent(e.target.value.slice(0, 10000))}
                rows={4}
                className="resize-none"
                maxLength={10000}
              />
              <p className="text-xs text-muted-foreground mt-1">{content.length}/10000</p>
            </div>

            {allowGreeting && (
              <div className="space-y-1">
                <Label>Іменинник</Label>
                <GreetingRecipientPicker value={recipient} onChange={setRecipient} />
              </div>
            )}

            {(() => {
              const embed = extractVideoEmbed(content);
              if (!embed || embed.platform === "link") return null;
              return (
                <div>
                  <Label>Формат відео</Label>
                  <RadioGroup
                    value={videoOrientation}
                    onValueChange={(v) => setVideoOrientation(v as any)}
                    className="flex flex-col gap-2 mt-2"
                  >
                    <label className="flex items-center gap-2 cursor-pointer text-sm">
                      <RadioGroupItem value="auto" id="edit-orient-auto" />
                      Автоматично
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-sm">
                      <RadioGroupItem value="horizontal" id="edit-orient-h" />
                      Горизонтальне (16:9)
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-sm">
                      <RadioGroupItem value="vertical" id="edit-orient-v" />
                      Вертикальне (9:16, Reels/Shorts)
                    </label>
                  </RadioGroup>
                </div>
              );
            })()}

            <div>
              <Label htmlFor="edit-category">Категорія (опціонально)</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Оберіть категорію" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="photographer">Фотограф</SelectItem>
                  <SelectItem value="videographer">Відеограф</SelectItem>
                  <SelectItem value="musician">Музикант</SelectItem>
                  <SelectItem value="host">Ведучий</SelectItem>
                  <SelectItem value="pyrotechnician">Піротехнік</SelectItem>
                  <SelectItem value="other">Інше</SelectItem>
                </SelectContent>
              </Select>
            </div>

          <PostPhotoPicker state={photoState} disabled={isUpdating} />
          {isUpdating && <p role="status" className="text-sm text-muted-foreground">Завантажено {photoProgress} з {photoState.photos.length}</p>}
            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleSubmit} 
                disabled={isUpdating || (!content.trim() && !photoState.photos.length && !previewUrl)}
                className="flex-1"
              >
                {isUpdating ? "Збереження..." : "Зберегти зміни"}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                disabled={isUpdating}
              >
                Скасувати
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>


    </>
  );
}
