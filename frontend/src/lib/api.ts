export type RetrievedScheme = {
  scheme_name?: string;
  scheme_type?: string;
  score?: number;
  description?: string;
  eligibility?: string;
  benefits?: string[];
  application_procedure?: string;
  objective?: string;
  year?: string | number;
  page_number?: number;
  text?: string;
  regions_focus?: string;
  assistance_type?: string;
  application_link?: string;
};

export type AskResponse = {
  chat_id: string;
  query: string;
  bot_response: string;
  retrieved_schemes: RetrievedScheme[];
};

export type ChatRecord = {
  _id?: string;
  chat_id?: string;
  query: string;
  response: string;
  createdAt?: string;
  updatedAt?: string;
};

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export async function uploadPdf(file: File): Promise<{ status: string; total_chunks?: number; message?: string }>{
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_BASE}/upload-pdf`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json();
}

export async function askQuestion(params: {
  query: string;
  news_param?: string | null;
  chat__id?: string | null;
}): Promise<AskResponse> {
  const form = new FormData();
  form.append("query", params.query);
  if (params.news_param) form.append("news_param", params.news_param);
  if (params.chat__id) form.append("chat__id", params.chat__id);

  const res = await fetch(`${API_BASE}/ask`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) throw new Error(`Ask failed: ${res.status}`);
  return res.json();
}

export async function getChat(chatId: string): Promise<ChatRecord | { error: string }>{
  const res = await fetch(`${API_BASE}/chat/${encodeURIComponent(chatId)}`);
  if (!res.ok) throw new Error(`Get chat failed: ${res.status}`);
  return res.json();
}

export async function getAllChats(): Promise<ChatRecord[]>{
  const res = await fetch(`${API_BASE}/chats`);
  if (!res.ok) throw new Error(`Get chats failed: ${res.status}`);
  return res.json();
}

export async function clearAllChats(): Promise<{ deletedCount?: number } | { status?: string }>{
  const res = await fetch(`${API_BASE}/chats/clear`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Clear chats failed: ${res.status}`);
  return res.json();
}
