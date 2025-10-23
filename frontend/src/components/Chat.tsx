import { useEffect, useMemo, useRef, useState } from "react";
import { askQuestion, type RetrievedScheme } from "../lib/api";
import type { Message } from "../lib/types";

function newId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

type Props = {
  onSchemes: (schemes: RetrievedScheme[]) => void;
  onChatId: (chatId: string) => void;
  initialChatId?: string | null;
};

export default function Chat({ onSchemes, onChatId, initialChatId }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [newsParam, setNewsParam] = useState<string>("");
  const [chatId, setChatId] = useState<string | null>(initialChatId ?? null);
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function addMessage(role: "user" | "assistant", content: string, cid?: string) {
    const msg: Message = { id: newId(), role, content, createdAt: Date.now(), chatId: cid ?? chatId ?? undefined };
    setMessages((prev) => [...prev, msg]);
  }

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function onSend() {
    if (!canSend) return;
    const text = input.trim();
    setInput("");
    addMessage("user", text);
    setLoading(true);
    try {
      const res = await askQuestion({ query: text, news_param: newsParam || null, chat__id: chatId });
      const newChatId = res.chat_id;
      setChatId(newChatId);
      onChatId(newChatId);
      addMessage("assistant", res.bot_response, newChatId);
      onSchemes(res.retrieved_schemes || []);
    } catch (err: any) {
      addMessage("assistant", `Error: ${err?.message ?? "Failed to get response"}`);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  return (
    <section className="chat">
      <div className="chat-header">
        <h2>Government Schemes Chatbot</h2>
        <div className="news-box">
          <input
            placeholder="Optional: news keyword (e.g., MSME)"
            value={newsParam}
            onChange={(e) => setNewsParam(e.target.value)}
          />
        </div>
      </div>

      <div className="messages" ref={listRef}>
        {messages.map((m) => (
          <div key={m.id} className={`message ${m.role}`}>
            <div className="bubble">
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message assistant">
            <div className="bubble">Thinking…</div>
          </div>
        )}
      </div>

      <div className="composer">
        <textarea
          placeholder="Ask about a scheme..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          rows={2}
        />
        <button onClick={onSend} disabled={!canSend}>Send</button>
      </div>
    </section>
  );
}
