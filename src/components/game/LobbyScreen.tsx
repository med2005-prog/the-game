import { motion } from 'framer-motion'
import { Button } from '@blinkdotnew/ui'
import { Users, Clock, Copy } from 'lucide-react'
import { useState } from 'react'

interface LobbyScreenProps { isHost: boolean; playerCount: number }

export function LobbyScreen({ isHost, playerCount }: LobbyScreenProps) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* ignore */ }
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6 max-w-sm text-center">
        <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Clock className="h-10 w-10 text-primary" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Waiting for Players</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">Share the room code with your friends. The game needs at least 2 players.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-foreground font-medium">{playerCount} player{playerCount !== 1 ? 's' : ''} joined</span>
        </div>
        <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 text-muted-foreground hover:text-foreground">
          <Copy className="h-3.5 w-3.5" />{copied ? 'Link Copied!' : 'Copy Invite Link'}
        </Button>
        {isHost && playerCount >= 2 && <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-emerald-400">Ready! Press Start in the sidebar.</motion.p>}
      </motion.div>
    </div>
  )
}
