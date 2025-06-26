export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  sources?: Array<{ source: string; chunk: number }>;
  contextQuality?: 'excellent' | 'good' | 'weak' | 'irrelevant' | 'no_relevant_info';
  contextLength?: number;
}

export interface FileInfo {
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
}

export interface ChatSession {
  id: string;
  name:string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProgressState {
  total: number;
  processed: number;
  current: string;
  done_files: string[];
  pending_files: string[];
}

export interface FailedFile {
  file: string;
  reason: string;
} 