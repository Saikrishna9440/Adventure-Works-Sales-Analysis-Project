export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
  chatId?: string;
};

export type UploadState = {
  status: "idle" | "uploading" | "success" | "error";
  message?: string;
  totalChunks?: number;
};
