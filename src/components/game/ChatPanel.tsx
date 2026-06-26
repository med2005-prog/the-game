import { useState, useRef, useEffect } from 'react'
import { Button, Input } from '@blinkdotnew/ui'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageSquare, Skull } from 'lucide-react'
import type { ChatMessage } from '@/types/game'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/hooks/useLanguage'

interface ChatPanelProps {
  chatMessages: ChatMessage[]
  userId: string
  isAlive: boolean
  gamePhase: string
  onSendChat: (text: string) => void
}

export function ChatPanel({ chatMessages, userId, isAlive, gamePhase, onSendChat }: ChatPanelProps) {
  const [text, setText] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [chatMessages])

  const handleSend = () => {
    if (!text.trim()) return
    onSendChat(text)
    setText('')
  }

  const canChat = isAlive && gamePhase !== 'lobby' && gamePhase !== 'game_over'

  return (
    <aside className="flex flex-col w-full lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-border bg-card/30">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border shrink-0">
        <MessageSquare className="h-4 w-4 text-muted-foreground" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('chatHeader')}</span>
        <span className="text-[10px] text-muted-foreground ml-auto">{chatMessages.length}</span>
      </div>
      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2">
        {chatMessages.length === 0 && <p className="text-xs text-muted-foreground text-center py-8">{t('noMessages')}</p>}
        {chatMessages.map((msg, i) => {
          const isMe = msg.userId === userId
          return (
            <motion.div key={msg.id || i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }} className={cn('flex flex-col', isMe ? 'items-end' : 'items-start')}>
              {msg.isSystem ? (
                <div className="w-full text-center">
                  <span className="text-[10px] text-muted-foreground italic bg-muted/50 px-3 py-1 rounded-full">{msg.text}</span>
                </div>
              ) : (
                <>
                  {!isMe && <span className="text-[10px] text-muted-foreground mb-0.5 px-1">{msg.displayName || 'Player'}</span>}
                  <div className={cn('max-w-[85%] px-3 py-1.5 rounded-2xl text-sm',
                    isMe ? 'bg-primary text-primary-foreground rounded-br-md' : 'bg-muted text-foreground rounded-bl-md')}>
                    {msg.text}
                  </div>
                </>
              )}
            </motion.div>
          )
        })}
      </div>
      <div className="shrink-0 border-t border-border p-3">
        {!canChat ? (
          <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground py-1.5">
            <Skull className="h-3 w-3" />
            <span>{!isAlive ? t('deadCantChat') : gamePhase === 'lobby' ? t('chatStartsSoon') : t('gameOver')}</span>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); handleSend() }} className="flex items-center gap-2">
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('typeMessage')} maxLength={300}
              className="h-9 text-sm bg-card border-border focus:border-primary" />
            <Button type="submit" size="sm" className="h-9 w-9 p-0 shrink-0 bg-primary hover:bg-primary/90" disabled={!text.trim()}>
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        )}
      </div>
    </aside>
  )
}
