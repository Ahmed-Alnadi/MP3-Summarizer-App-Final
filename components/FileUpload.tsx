
import React, { useState, useCallback } from 'react';
import { UploadIcon, FileMusicIcon, CheckCircleIcon } from './Icons';

interface FileUploadProps {
  onFileChange: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'audio/mpeg') {
        setSelectedFile(file);
        onFileChange(file);
      } else {
        alert('Please drop an MP3 file.');
      }
    }
  }, [onFileChange]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setSelectedFile(file);
      onFileChange(file);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg transition-colors duration-200 ${isDragging ? 'border-brand-primary bg-slate-700/50' : 'border-slate-600 bg-slate-800'}`}
    >
      <input
        type="file"
        id="file-upload"
        className="absolute w-full h-full opacity-0 cursor-pointer"
        accept=".mp3,audio/mpeg"
        onChange={handleFileSelect}
      />
      {selectedFile ? (
        <div className="text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <p className="font-semibold text-white">File Selected</p>
            <p className="text-sm text-slate-300 break-all">{selectedFile.name}</p>
            <p className="text-xs text-slate-400 mt-1">{formatFileSize(selectedFile.size)}</p>
        </div>
      ) : (
        <label htmlFor="file-upload" className="text-center cursor-pointer">
            <UploadIcon className="w-12 h-12 mx-auto text-slate-400 mb-4" />
            <p className="font-semibold text-white">
                <span className="text-brand-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-slate-400">MP3 audio file</p>
        </label>
      )}
    </div>
  );
};
