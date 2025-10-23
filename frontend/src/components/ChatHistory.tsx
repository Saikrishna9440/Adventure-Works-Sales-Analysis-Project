import { useEffect, useState } from "react";
import { clearAllChats, getAllChats, type ChatRecord } from "../lib/api";

type Props = {
  onPickChatId: (chatId: string) => void;
  activeChatId?: string | null;
};

export default function ChatHistory({ onPickChatId, activeChatId }: Props) {
  const [chats, setChats] = useState<ChatRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [clearing, setClearing] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await getAllChats();
      setChats(Array.isArray(res) ? res : []);
    } catch (e) {
      // noop
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function clear() {
    if (!confirm("Clear all chat history?")) return;
    setClearing(true);
    try {
      await clearAllChats();
      await load();
    } finally {
      setClearing(false);
    }
  }

  return (
    <aside className="history">
      <div className="history-header">
        <h3>Chat History</h3>
        <button onClick={clear} disabled={clearing}>Clear</button>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : chats.length === 0 ? (
        <div>No previous chats</div>
      ) : (
        <ul>
          {chats.map((c, idx) => {
            const cid = c.chat_id || c._id || String(idx);
            const title = c.query?.slice(0, 40) || cid;
            return (
              <li key={cid}>
                <button
                  className={cid === activeChatId ? "active" : ""}
                  onClick={() => onPickChatId(cid)}
                  title={c.query}
                >
                  {title}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
