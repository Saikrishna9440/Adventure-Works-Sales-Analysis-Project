import { useEffect, useState } from 'react'
import './App.css'
import UploadPdf from './components/UploadPdf'
import Chat from './components/Chat'
import SchemesPanel from './components/SchemesPanel'
import ChatHistory from './components/ChatHistory'
import type { RetrievedScheme } from './lib/api'

function App() {
  const [schemes, setSchemes] = useState<RetrievedScheme[]>([])
  const [activeChatId, setActiveChatId] = useState<string | null>(() => {
    return localStorage.getItem('chat_id')
  })

  useEffect(() => {
    if (activeChatId) {
      localStorage.setItem('chat_id', activeChatId)
    } else {
      localStorage.removeItem('chat_id')
    }
  }, [activeChatId])

  return (
    <div className="app-layout">
      <ChatHistory onPickChatId={setActiveChatId} activeChatId={activeChatId} />
      <div>
        <UploadPdf />
        <div style={{ height: 12 }} />
        <Chat
          onSchemes={setSchemes}
          onChatId={setActiveChatId}
          initialChatId={activeChatId}
        />
      </div>
      <SchemesPanel schemes={schemes} />
    </div>
  )
}

export default App
