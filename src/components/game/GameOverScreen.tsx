import { motion } from 'framer-motion'
import { Button } from '@blinkdotnew/ui'
import { useNavigate } from '@tanstack/react-router'
import { Skull, Shield, Trophy, RotateCcw, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GameOverScreenProps { winner: 'citizens' | 'killer' | null; isKiller: boolean }

export function GameOverScreen({ winner, isKiller }: GameOverScreenProps) {
  const navigate = useNavigate()
  const playerWon = (winner === 'citizens' && !isKiller) || (winner === 'killer' && isKiller)

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className={cn('absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px]',
          playerWon ? 'bg-emerald-500/15' : 'bg-destructive/10')} />
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }} className="flex flex-col items-center gap-6 max-w-sm text-center relative z-10">
        <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2, type: 'spring', bounce: 0.6 }}
          className={cn('w-24 h-24 rounded-3xl flex items-center justify-center shadow-lg',
            playerWon ? 'bg-emerald-500/20 border-2 border-emerald-500/40 shadow-emerald-500/20' : 'bg-destructive/10 border-2 border-destructive/20 shadow-destructive/10')}>
          {playerWon ? <Trophy className="h-12 w-12 text-emerald-400" /> : <Skull className="h-12 w-12 text-destructive" />}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h2 className={cn('text-3xl font-serif font-bold mb-2', playerWon ? 'text-emerald-400' : 'text-destructive')}>
            {playerWon ? 'You Win!' : 'You Lost'}
          </h2>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            {winner === 'citizens' ? <><Shield className="h-4 w-4 text-secondary" /><span>The Citizens prevailed</span></>
              : <><Skull className="h-4 w-4 text-accent" /><span>The Killer escaped</span></>}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className={cn('flex items-center gap-2 px-4 py-2 rounded-full text-sm',
            isKiller ? 'bg-accent/10 border border-accent/20 text-accent' : 'bg-secondary/10 border border-secondary/20 text-secondary')}>
          {isKiller ? <Skull className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
          <span>You were {isKiller ? 'the Killer' : 'a Citizen'}</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex gap-3 mt-2">
          <Button variant="outline" onClick={() => navigate({ to: '/' })} className="gap-2"><Home className="h-4 w-4" />Home</Button>
          <Button onClick={() => window.location.reload()} className="gap-2 bg-primary hover:bg-primary/90"><RotateCcw className="h-4 w-4" />Play Again</Button>
        </motion.div>
      </motion.div>
    </div>
  )
}
