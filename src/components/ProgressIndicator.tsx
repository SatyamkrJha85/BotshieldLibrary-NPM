import React from 'react';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { ProgressState, FailedFile } from '../types';

interface ProgressIndicatorProps {
  progress: ProgressState;
  failedFiles: FailedFile[];
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ progress, failedFiles }) => {
  const progressPercentage = progress.total > 0 ? Math.round((progress.processed / progress.total) * 100) : 0;

  if (progress.total === 0) {
    return (
      <div className="text-center text-gray-500 py-4">
        <p className="text-sm">No documents to process</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-900">Processing Documents</span>
          <span className="text-sm text-gray-500">{progressPercentage}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-600 mt-1">
          {progress.processed} of {progress.total} processed
          {progress.current && ` • Currently: ${progress.current}`}
        </p>
      </div>

      {failedFiles.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <span className="text-sm font-medium text-red-900">Failed Files</span>
          </div>
          <div className="space-y-1">
            {failedFiles.map((failedFile, index) => (
              <div key={index} className="text-xs text-red-700">
                <span className="font-medium">{failedFile.file}:</span> {failedFile.reason}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="text-center p-2 bg-green-50 rounded">
          <CheckCircle className="h-4 w-4 text-green-500 mx-auto mb-1" />
          <span className="text-green-700 font-medium">{progress.done_files.length}</span>
          <p className="text-green-600">Completed</p>
        </div>
        <div className="text-center p-2 bg-blue-50 rounded">
          <Clock className="h-4 w-4 text-blue-500 mx-auto mb-1" />
          <span className="text-blue-700 font-medium">{progress.pending_files.length}</span>
          <p className="text-blue-600">Pending</p>
        </div>
        <div className="text-center p-2 bg-red-50 rounded">
          <AlertCircle className="h-4 w-4 text-red-500 mx-auto mb-1" />
          <span className="text-red-700 font-medium">{failedFiles.length}</span>
          <p className="text-red-600">Failed</p>
        </div>
      </div>
    </div>
  );
}; 