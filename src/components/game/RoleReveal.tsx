import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Skull, Shield, Eye, EyeOff } from 'lucide-react'
import type { GamePlayer } from '@/types/game'
import { cn } from '@/lib/utils'

interface RoleRevealProps {
  myPlayer: GamePlayer | null
  onComplete: () => void
}

export function RoleReveal({ myPlayer, onComplete }: RoleRevealProps) {
  const [revealed, setRevealed] = useState(false)
  const role = myPlayer?.role === 'killer' ? 'killer' : 'citizen'

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 600)
    return () => clearTimeout(timer)
  }, [])

  const isKiller = role === 'killer'

  return (
    <motion.div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className={cn('absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px]',
          isKiller ? 'bg-accent/15' : 'bg-secondary/15')} />
      </div>
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div key="hidden" exit={{ opacity: 0, scale: 0.9 }} className="flex flex-col items-center gap-6">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
              <EyeOff className="h-16 w-16 text-muted-foreground/40" />
            </motion.div>
            <p className="text-lg text-muted-foreground font-serif italic">{t('roleRevealing')}...</p>
          </motion.div>
        ) : (
          <motion.div key="revealed" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }} className="flex flex-col items-center gap-5">
            <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.5, type: 'spring', bounce: 0.5 }}
              className={cn('w-24 h-24 rounded-3xl flex items-center justify-center shadow-lg',
                isKiller ? 'bg-accent/20 border-2 border-accent shadow-accent/20' : 'bg-secondary/20 border-2 border-secondary shadow-secondary/20')}>
              {isKiller ? <Skull className="h-12 w-12 text-accent" /> : <Shield className="h-12 w-12 text-secondary" />}
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-center">
              <p className="text-sm text-muted-foreground uppercase tracking-[0.2em] mb-1">{t('youAre')}</p>
              <h2 className={cn('text-4xl font-serif font-bold', isKiller ? 'text-accent' : 'text-secondary')}>
                {isKiller ? t('theKiller') : t('aCitizen')}
              </h2>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="text-sm text-muted-foreground text-center max-w-xs leading-relaxed">
              {isKiller ? t('killerMission') : t('citizenMission')}
            </motion.p>
            <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              onClick={onComplete}
              className={cn('mt-4 px-8 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105 active:scale-95',
                isKiller ? 'bg-accent text-accent-foreground hover:bg-accent/90' : 'bg-secondary text-secondary-foreground hover:bg-secondary/90')}>
              <span className="flex items-center gap-2"><Eye className="h-4 w-4" />{t('understandBtn')}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
