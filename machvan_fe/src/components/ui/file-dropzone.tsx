'use client';
import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from './button';
interface FileDropzoneProps {
  label: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
}
export function FileDropzone({
  label,
  accept,
  multiple = false,
  disabled = false,
  onFiles,
}: FileDropzoneProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const handleFiles = (files: FileList | null) => {
    if (!disabled && files?.length) onFiles(Array.from(files).slice(0, multiple ? undefined : 1));
  };
  return (
    <div
      className={cn(
        'grid justify-items-center gap-3 rounded-panel border-2 border-dashed border-line bg-canvas p-6 text-center',
        dragging && 'border-primary bg-folder-pale',
        disabled && 'opacity-50',
      )}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <UploadCloud className="size-8 text-primary" aria-hidden="true" />
      <p className="text-sm font-semibold">{label}</p>
      <input
        ref={ref}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = '';
        }}
      />
      <Button variant="secondary" disabled={disabled} onClick={() => ref.current?.click()}>
        Chọn tệp
      </Button>
    </div>
  );
}
