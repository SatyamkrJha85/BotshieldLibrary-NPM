import React from 'react';
import { Trash2, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { FileInfo, ProgressState, FailedFile } from '../types';

interface FileManagerProps {
  files: FileInfo[];
  onDelete: (fileName: string) => void;
  progress: ProgressState;
  failedFiles: FailedFile[];
}

export const FileManager: React.FC<FileManagerProps> = ({ files, onDelete, progress, failedFiles }) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getFileIcon = (file: FileInfo) => {
    if (file.type === 'application/pdf') return '📄';
    if (file.type.includes('word')) return '📝';
    if (file.type.includes('excel') || file.type.includes('spreadsheet')) return '📊';
    if (file.type.startsWith('image/')) return '🖼️';
    return '📎';
  };

  const getFileStatus = (fileName: string) => {
    const failed = failedFiles.find(f => f.file === fileName);
    if (failed) {
      return { status: 'failed', icon: AlertCircle, color: 'text-red-500', reason: failed.reason };
    } else if (progress.done_files.includes(fileName)) {
      return { status: 'processed', icon: CheckCircle, color: 'text-green-500' };
    } else if (progress.current === fileName) {
      return { status: 'processing', icon: Clock, color: 'text-blue-500' };
    } else if (progress.pending_files.includes(fileName)) {
      return { status: 'pending', icon: Clock, color: 'text-gray-500' };
    } else {
      return { status: 'unknown', icon: AlertCircle, color: 'text-gray-400' };
    }
  };

  if (files.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <FileText className="mx-auto h-8 w-8 mb-2" />
        <p className="text-sm">No files uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {files.map((file) => {
        const fileStatus = getFileStatus(file.name);
        const StatusIcon = fileStatus.icon;
        
        return (
          <div key={file.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <span className="text-lg">{getFileIcon(file)}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.name}
                  </p>
                  <span title={fileStatus.status === 'failed' ? fileStatus.reason : fileStatus.status}>
                    <StatusIcon className={`h-4 w-4 ${fileStatus.color}`} />
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>{formatFileSize(file.size)}</span>
                  <span>•</span>
                  <span>{formatDate(file.uploadedAt)}</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => onDelete(file.name)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete file"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}; 