import { useState } from "react";
import { uploadPdf } from "../lib/api";
import type { UploadState } from "../lib/types";

export default function UploadPdf() {
  const [uploadState, setUploadState] = useState<UploadState>({ status: "idle" });

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadState({ status: "uploading" });
    try {
      const res = await uploadPdf(file);
      setUploadState({ status: "success", totalChunks: res.total_chunks, message: res.status });
    } catch (err: any) {
      setUploadState({ status: "error", message: err?.message ?? "Upload failed" });
    }
  }

  return (
    <div className="card">
      <h3>Upload PDF to Knowledge Base</h3>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <div className="status">
        {uploadState.status === "uploading" && <span>Uploading...</span>}
        {uploadState.status === "success" && (
          <span>Uploaded. Chunks: {uploadState.totalChunks ?? 0}</span>
        )}
        {uploadState.status === "error" && (
          <span style={{ color: "#d00" }}>Error: {uploadState.message}</span>
        )}
      </div>
    </div>
  );
}
