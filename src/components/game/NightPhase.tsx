import { motion } from 'framer-motion'
import { Button } from '@blinkdotnew/ui'
import { Moon, Skull, Clock, Shield } from 'lucide-react'
import type { GamePlayer } from '@/types/game'
import { cn } from '@/lib/utils'

interface NightPhaseProps {
  isKiller: boolean; isAlive: boolean; canVoteTargets: GamePlayer[]; timer: number; onKillTarget: (id: string) => void
}

export function NightPhase({ isKiller, isAlive, canVoteTargets, timer, onKillTarget }: NightPhaseProps) {
  if (!isAlive) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-4 text-center">
          <Skull className="h-12 w-12 text-muted-foreground/50" />
          <h2 className="text-xl font-serif font-bold text-muted-foreground">You Are Dead</h2>
          <p className="text-sm text-muted-foreground max-w-xs">The night falls without you. Wait for morning.</p>
        </motion.div>
      </div>
    )
  }

  if (isKiller) {
    const targets = canVoteTargets.filter(p => Number(p.isAlive) > 0)
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-6 max-w-sm w-full">
          <div className="text-center">
            <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-3">
              <Moon className="h-5 w-5 text-accent" /><span className="text-sm font-semibold text-accent">Night Phase</span>
            </motion.div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-1">Choose Your Target</h2>
            <p className="text-sm text-muted-foreground">Eliminate one citizen while everyone sleeps.</p>
          </div>
          {timer > 0 && (
            <motion.div key={timer} initial={{ scale: 1.2 }} animate={{ scale: 1 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border">
              <Clock className="h-4 w-4 text-amber-400" /><span className="text-sm font-mono font-semibold text-foreground">{timer}s</span>
            </motion.div>
          )}
          <div className="w-full space-y-2">
            {targets.length === 0 ? <p className="text-sm text-muted-foreground text-center py-4">No targets available.</p>
              : targets.map((player, i) => (
                <motion.div key={player.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                  <Button variant="outline" onClick={() => onKillTarget(player.id)}
                    className={cn('w-full justify-start gap-3 h-12 px-4 border-accent/20 hover:bg-accent/10 hover:border-accent/50 hover:scale-[1.01] active:scale-[0.99] transition-all')}>
                    <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-xs font-bold shrink-0">
                      {(player.displayName || '?')[0].toUpperCase()}
                    </div>
                    <span className="text-sm font-medium">{player.displayName}</span>
                    <Skull className="h-4 w-4 text-accent ml-auto" />
                  </Button>
                </motion.div>
              ))}
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-5 text-center max-w-xs">
        <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl bg-muted/50 border border-border flex items-center justify-center">
          <Moon className="h-10 w-10 text-muted-foreground" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Night Falls</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">Close your eyes. The killer is making their move...</p>
        </div>
        {timer > 0 && (
          <motion.div key={timer} initial={{ scale: 1.1 }} animate={{ scale: 1 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border">
            <Clock className="h-4 w-4 text-muted-foreground" /><span className="text-sm font-mono text-muted-foreground">{timer}s</span>
          </motion.div>
        )}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-3"><Shield className="h-3.5 w-3.5" /><span>Stay silent. Dawn approaches.</span></div>
      </motion.div>
    </div>
  )
}
