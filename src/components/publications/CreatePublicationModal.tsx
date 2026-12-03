import { usePostPhotos } from '@/hooks/usePostPhotos';
import { PostPhotoPicker } from '@/components/publications/PostPhotoPicker';
import { uploadPostPhotos } from '@/lib/uploadPostPhotos';
import { postPhotoUrls } from '@/lib/postPhotos';

import React, { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import { uploadToStorage } from "@/lib/storage";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { compressImageAsFile, validateImageSize, OUTPUT_FORMAT, OUTPUT_EXTENSION } from "@/lib/imageCompression";
import { extractVideoEmbed } from "@/lib/videoEmbed";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Validation schema for post content
const postSchema = z.object({
  content: z.string()
    .max(10000, "Текст публікації не може перевищувати 10000 символів"),
  category: z.string().max(50).optional().nullable()
});

const HEIC_TYPES = ['image/heic', 'image/heif'];

interface CreatePublicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  onSuccess?: () => void;
}

export function CreatePublicationModal({ 
  open, 
  onOpenChange, 
  userId,
  onSuccess 
}: CreatePublicationModalProps) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [videoOrientation, setVideoOrientation] = useState<"auto" | "vertical" | "horizontal">("auto");
  const [isUploading, setIsUploading] = useState(false);
  const photoState = usePostPhotos();
  const [photoProgress, setPhotoProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async () => {
    if (isUploading || (!content.trim() && !photoState.photos.length)) return;
    // Validate content with Zod
    const validation = postSchema.safeParse({ content: content.trim(), category: category || null });
    if (!validation.success) {
      toast.error(validation.error.errors[0]?.message || "Помилка валідації");
      return;
    }

    let uploadedPhotos: Awaited<ReturnType<typeof uploadPostPhotos>> | undefined;
    setPhotoProgress(0);
    setIsUploading(true);
    
    try {
      uploadedPhotos = await uploadPostPhotos(photoState.photos, userId, setPhotoProgress);
      const mediaUrl = uploadedPhotos.urls[0] || null;

      const detectedEmbed = extractVideoEmbed(content);
      const hasVideoEmbed = !!detectedEmbed && detectedEmbed.platform !== "link";

      // Зберігаємо публікацію в базі даних
      const postData: any = {
        user_id: userId,
        content: content,
        media_url: mediaUrl,
        media_urls: uploadedPhotos.urls,
        category: category || null,
        likes_count: 0,
        comments_count: 0
      };
      if (hasVideoEmbed && videoOrientation !== "auto") {
        postData.video_orientation = videoOrientation;
      }

      console.log('Створення публікації:', postData);

      const { data, error } = await supabase
        .from('posts')
        .insert([postData])
        .select()
        .single();

      if (error) {
        console.error('Помилка створення публікації:', error);
        throw error;
      }

      console.log('Публікацію створено:', data);
      toast.success('Публікацію успішно створено!');
      
      // Очищаємо форму
      photoState.reset();
      setContent("");
      setCategory("");
      setVideoOrientation("auto");
      setSelectedFile(null);
      setPreviewUrl(null);
      
      // Закриваємо модальне вікно
      onOpenChange(false);
      
      // Викликаємо callback для оновлення списку публікацій
      if (onSuccess) {
        onSuccess();
      }
      
    } catch (error) {
      await uploadedPhotos?.cleanup();
      console.error('Помилка при створенні публікації:', error);
      toast.error('Не вдалося створити публікацію');
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={o => { if (!isUploading) onOpenChange(o); }}>
      <DialogContent className="max-w-md max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Створити публікацію</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="content">Текст публікації</Label>
            <Textarea
              id="content"
              placeholder="Поділіться своїми думками..."
              value={content}
              onChange={(e) => setContent(e.target.value.slice(0, 10000))}
              rows={4}
              className="resize-none"
              maxLength={10000}
            />
            <p className="text-xs text-muted-foreground mt-1">{content.length}/10000</p>
          </div>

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
                    <RadioGroupItem value="auto" id="orient-auto" />
                    Автоматично
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <RadioGroupItem value="horizontal" id="orient-h" />
                    Горизонтальне (16:9)
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <RadioGroupItem value="vertical" id="orient-v" />
                    Вертикальне (9:16, Reels/Shorts)
                  </label>
                </RadioGroup>
              </div>
            );
          })()}

          <div>
            <Label htmlFor="category">Категорія (опціонально)</Label>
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

          <PostPhotoPicker state={photoState} disabled={isUploading} />
          {isUploading && <p role="status" className="text-sm text-muted-foreground">Завантажено {photoProgress} з {photoState.photos.length}</p>}
          <div className="flex gap-2 pt-4">
            <Button 
              onClick={handleSubmit} 
              disabled={isUploading || (!content.trim() && !photoState.photos.length)}
              className="flex-1"
            >
              {isUploading ? "Створення..." : "Опублікувати"}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={isUploading}
            >
              Скасувати
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
