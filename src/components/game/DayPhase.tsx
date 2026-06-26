import { useState } from 'react'
import { Button } from '@blinkdotnew/ui'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Clock, Skull, Vote, AlertTriangle, Users } from 'lucide-react'
import type { GamePlayer } from '@/types/game'
import { cn } from '@/lib/utils'

interface DayPhaseProps {
  phase: 'day' | 'voting'; isAlive: boolean; canVoteTargets: GamePlayer[]
  nightResult: { killed: string | null; killedName: string | null }
  voteResult: { eliminated: string | null; eliminatedName: string | null; role: string | null }
  timer: number; selectedVote: string | null; onVote: (id: string) => void
}

function TimerBadge({ seconds, dim }: { seconds: number; dim?: boolean }) {
  if (seconds <= 0) return null
  return (
    <motion.div key={seconds} initial={{ scale: 1.2 }} animate={{ scale: 1 }}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border">
      <Clock className="h-4 w-4 text-amber-400" />
      <span className={cn('text-sm font-mono font-semibold', dim ? 'text-muted-foreground' : 'text-foreground')}>{seconds}s</span>
    </motion.div>
  )
}

export function DayPhase({ phase, isAlive, canVoteTargets, nightResult, voteResult, timer, selectedVote, onVote }: DayPhaseProps) {
  const [showNightResult, setShowNightResult] = useState(true)

  if (showNightResult && nightResult.killed) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-5 text-center max-w-sm">
          <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
            className="w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
            <Skull className="h-10 w-10 text-destructive" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Someone Has Been Killed</h2>
            <p className="text-lg font-semibold text-destructive">{nightResult.killedName}</p>
            <p className="text-sm text-muted-foreground mt-2">was found dead this morning.</p>
          </div>
          <Button onClick={() => setShowNightResult(false)} className="gap-2 bg-primary hover:bg-primary/90 mt-2">Continue to Discussion</Button>
        </motion.div>
      </div>
    )
  }

  if (!isAlive) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-4 text-center">
          <Skull className="h-12 w-12 text-muted-foreground/50" />
          <h2 className="text-xl font-serif font-bold text-muted-foreground">You Are Dead</h2>
          <p className="text-sm text-muted-foreground max-w-xs">You can observe but cannot vote.</p>
        </motion.div>
      </div>
    )
  }

  if (phase === 'voting') {
    const targets = canVoteTargets.filter(p => Number(p.isAlive) > 0)
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-5 max-w-sm w-full">
          <div className="text-center">
            <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-3">
              <Vote className="h-5 w-5 text-secondary" /><span className="text-sm font-semibold text-secondary">Voting Phase</span>
            </motion.div>
            <h2 className="text-xl font-serif font-bold text-foreground mb-1">Vote to Eliminate</h2>
            <p className="text-sm text-muted-foreground">Who do you think is the killer?</p>
          </div>
          <TimerBadge seconds={timer} />
          <div className="w-full space-y-2">
            {targets.length === 0 ? <p className="text-sm text-muted-foreground text-center py-4">No one to vote for.</p>
              : targets.map((player, i) => {
                const isSelected = selectedVote === player.id
                return (
                  <motion.div key={player.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                    <Button variant={isSelected ? 'default' : 'outline'} onClick={() => onVote(player.id)}
                      className={cn('w-full justify-start gap-3 h-12 px-4 transition-all hover:scale-[1.01] active:scale-[0.99]',
                        isSelected ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground border-secondary' : 'border-border hover:bg-secondary/10 hover:border-secondary/40')}>
                      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                        isSelected ? 'bg-secondary-foreground/20 text-secondary-foreground' : 'bg-card border border-border')}>
                        {(player.displayName || '?')[0].toUpperCase()}
                      </div>
                      <span className="text-sm font-medium">{player.displayName}</span>
                      {isSelected && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-auto"><Vote className="h-4 w-4" /></motion.span>}
                    </Button>
                  </motion.div>
                )
              })}
          </div>
          <AnimatePresence>
            {voteResult.eliminated && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 text-sm w-full">
                <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-destructive">{voteResult.eliminatedName} was eliminated</p>
                  <p className="text-xs text-muted-foreground mt-0.5">They were a {voteResult.role}.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-0 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-5 text-center max-w-sm">
        <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 3 }}
          className="w-20 h-20 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
          <Sun className="h-10 w-10 text-secondary" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Discussion Phase</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">Discuss with the group. Use the chat to share your suspicions.</p>
        </div>
        <TimerBadge seconds={timer} dim />
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-3"><Users className="h-3.5 w-3.5" /><span>Use the chat panel to discuss</span></div>
      </motion.div>
    </div>
  )
}
