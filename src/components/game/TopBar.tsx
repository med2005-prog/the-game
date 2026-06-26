import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Button, Badge } from '@blinkdotnew/ui'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Copy, Check, Wifi, Globe } from 'lucide-react'
import type { GameRoom } from '@/types/game'
import { useLanguage } from '@/hooks/useLanguage'

interface TopBarProps {
  room: GameRoom | null
  presenceUsers: { userId: string; metadata?: Record<string, unknown>; joinedAt: number; lastSeen: number }[]
}

export function TopBar({ room, presenceUsers }: TopBarProps) {
  const navigate = useNavigate()
  const { language, setLanguage, t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!room?.code) return
    await navigator.clipboard.writeText(room.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-14 px-4 border-b border-border bg-background/95 backdrop-blur-sm shrink-0">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
          onClick={() => navigate({ to: '/' })}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        {room && (
          <motion.button initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors cursor-pointer group">
            <span className="text-sm font-mono font-semibold tracking-[0.2em] text-foreground">{room.code}</span>
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="opacity-40 group-hover:opacity-100 transition-opacity">
                  <Copy className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          className="h-8 px-2.5 text-xs font-semibold gap-1.5 border-border/80 hover:border-primary/40 bg-card/40 hover:bg-card/80 transition-colors"
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
        >
          <Globe className="h-3.5 w-3.5 text-primary" />
          <span>{language === 'en' ? 'العربية' : 'English'}</span>
        </Button>
        {room && <Badge variant="secondary" className="text-xs">{t('roundText')} {room.roundNumber}</Badge>}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Wifi className="h-3 w-3" />
          <span>{presenceUsers.length} {t('onlineText')}</span>
        </div>
      </div>
    </header>
  )
}
