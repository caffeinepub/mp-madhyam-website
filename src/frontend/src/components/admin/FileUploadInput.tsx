import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, X, FileImage, FileType } from 'lucide-react';
import { useActor } from '../../hooks/useActor';
import { loadConfig } from '../../config';
import { StorageClient } from '../../utils/StorageClient';
import { HttpAgent } from '@icp-sdk/core/agent';

interface FileUploadInputProps {
  label: string;
  accept?: string;
  currentUrl?: string;
  onUrlChange: (url: string) => void;
  fileType?: 'image' | 'pdf';
  maxSizeMB?: number;
}

export default function FileUploadInput({
  label,
  accept = 'image/*',
  currentUrl,
  onUrlChange,
  fileType = 'image',
  maxSizeMB = 10,
}: FileUploadInputProps) {
  const { actor } = useActor();
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(currentUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      setError(`File size must be less than ${maxSizeMB}MB`);
      return;
    }

    setError(null);
    setUploading(true);
    setUploadProgress(0);

    try {
      // Initialize storage client
      const config = await loadConfig();
      const agent = new HttpAgent({
        host: config.backend_host,
      });

      if (config.backend_host?.includes('localhost')) {
        await agent.fetchRootKey();
      }

      const storageClient = new StorageClient(
        config.bucket_name,
        config.storage_gateway_url,
        config.backend_canister_id,
        config.project_id,
        agent
      );

      // Convert file to Uint8Array
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      // Upload file
      const { hash } = await storageClient.putFile(bytes, (percentage) => {
        setUploadProgress(percentage);
      });

      // Get URL
      const url = await storageClient.getDirectURL(hash);

      // Update preview and notify parent
      setPreviewUrl(url);
      onUrlChange(url);
      setUploadProgress(100);

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error('File upload error:', err);
      setError(err instanceof Error ? err.message : 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreviewUrl(undefined);
    onUrlChange('');
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <Label>{label}</Label>

      {/* Preview */}
      {previewUrl && fileType === 'image' && (
        <div className="relative inline-block">
          <img
            src={previewUrl}
            alt="Preview"
            className="max-w-xs max-h-48 rounded-lg border border-border object-contain"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2"
            onClick={handleRemove}
            type="button"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {previewUrl && fileType === 'pdf' && (
        <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-muted/50">
          <FileType className="h-8 w-8 text-primary" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">PDF Uploaded</p>
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline"
            >
              View PDF
            </a>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            type="button"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Upload button */}
      {!previewUrl && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
            disabled={uploading}
            id={`file-upload-${label}`}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="w-full"
          >
            <Upload className="mr-2 h-4 w-4" />
            {uploading ? 'Uploading...' : `Upload ${fileType === 'image' ? 'Image' : 'PDF'}`}
          </Button>
        </div>
      )}

      {/* Progress bar */}
      {uploading && (
        <div className="space-y-2">
          <Progress value={uploadProgress} className="h-2" />
          <p className="text-xs text-muted-foreground text-center">
            Uploading: {uploadProgress}%
          </p>
        </div>
      )}

      {/* Error message */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Help text */}
      <p className="text-xs text-muted-foreground">
        Maximum file size: {maxSizeMB}MB
      </p>
    </div>
  );
}
