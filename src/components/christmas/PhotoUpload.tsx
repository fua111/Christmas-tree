import { useRef, useEffect } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PhotoUploadProps {
  photos: string[];
  onPhotosChange: (photos: string[]) => void;
  maxPhotos?: number;
}

const STORAGE_KEY = 'christmas-tree-photos';

export function PhotoUpload({ photos, onPhotosChange, maxPhotos = 12 }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // 从localStorage加载照片
  useEffect(() => {
    try {
      const savedPhotos = localStorage.getItem(STORAGE_KEY);
      if (savedPhotos) {
        const parsed = JSON.parse(savedPhotos);
        if (Array.isArray(parsed) && parsed.length > 0) {
          onPhotosChange(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load photos from localStorage:', error);
    }
  }, []);

  // 保存照片到localStorage
  const savePhotosToStorage = (newPhotos: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPhotos));
    } catch (error) {
      console.error('Failed to save photos to localStorage:', error);
      // 如果存储失败（可能是容量限制），尝试清理并重试
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        alert('存储空间不足，请减少照片数量或清除一些照片');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newPhotos: string[] = [];
    const remainingSlots = maxPhotos - photos.length;
    const filesToProcess = Math.min(files.length, remainingSlots);

    Array.from(files).slice(0, filesToProcess).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          newPhotos.push(event.target.result as string);
          if (newPhotos.length === filesToProcess) {
            const updatedPhotos = [...photos, ...newPhotos];
            onPhotosChange(updatedPhotos);
            savePhotosToStorage(updatedPhotos);
          }
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleRemovePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    onPhotosChange(newPhotos);
    savePhotosToStorage(newPhotos);
  };

  const handleClearAll = () => {
    onPhotosChange([]);
    savePhotosToStorage([]);
  };

  return (
    <div className="absolute bottom-4 right-4 z-10">
      <div className="flex flex-col items-end gap-2">
        {photos.length > 0 && (
          <div className="glass rounded-lg p-2 flex items-center gap-2 mb-2">
            <span className="text-xs text-muted-foreground px-2">
              {photos.length}/{maxPhotos} 张照片
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-xs text-accent hover:text-accent/80"
            >
              清空全部
            </Button>
          </div>
        )}
        
        <Button
          onClick={() => inputRef.current?.click()}
          disabled={photos.length >= maxPhotos}
          className="glass-gold hover:bg-christmas-gold/30 text-foreground rounded-full px-4 py-2 flex items-center gap-2"
        >
          <ImagePlus className="w-5 h-5" />
          <span className="text-sm font-medium">
            {photos.length >= maxPhotos ? '已达上限' : '添加照片'}
          </span>
        </Button>
        
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}
