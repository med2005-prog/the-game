import { Button, Badge } from '@blinkdotnew/ui'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Skull, Shield, Play, Users } from 'lucide-react'
import type { GamePlayer } from '@/types/game'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/hooks/useLanguage'

interface PlayerListProps {
  players: GamePlayer[]
  userId: string
  hostUserId: string
  isHost: boolean
  roomStatus: string
  onStartGame: () => void
}

export function PlayerList({ players, userId, hostUserId, isHost, roomStatus, onStartGame }: PlayerListProps) {
  const { t } = useLanguage()

  return (
    <aside className="flex flex-col w-full lg:w-56 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-card/30">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('playersHeader')}</span>
        </div>
        <Badge variant="outline" className="text-[10px] px-1.5 py-0">{players.length}</Badge>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto p-2 space-y-1">
        <AnimatePresence>
          {players.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-xs text-muted-foreground text-center py-6">{t('waitingPlayersList')}</motion.p>
          )}
          {players.map((player, i) => {
            const isMe = player.userId === userId
            const isDead = Number(player.isAlive) === 0
            const isThisHost = player.userId === hostUserId
            return (
              <motion.div key={player.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={cn('flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors',
                  isMe && 'bg-primary/10 border border-primary/20', isDead && 'opacity-50')}>
                <div className={cn('w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold',
                  isDead ? 'bg-muted text-muted-foreground' : isMe ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground')}>
                  {isDead ? <Skull className="h-4 w-4" /> : (player.displayName || '?')[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={cn('text-sm truncate', isMe ? 'font-semibold text-foreground' : 'text-foreground',
                      isDead && 'line-through text-muted-foreground')}>
                      {player.displayName || 'Player'}{isMe && t('youSuffix')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    {isThisHost && <span className="flex items-center gap-0.5 text-[10px] text-amber-400"><Crown className="h-2.5 w-2.5" />{t('hostLabel')}</span>}
                    {isDead ? <span className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Skull className="h-2.5 w-2.5" />{t('deadLabel')}</span>
                      : <span className="text-[10px] text-emerald-400 flex items-center gap-0.5"><Shield className="h-2.5 w-2.5" />{t('aliveLabel')}</span>}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
      {isHost && roomStatus === 'waiting' && (
        <div className="shrink-0 p-3 border-t border-border">
          <Button onClick={onStartGame} disabled={players.length < 2}
            className="w-full gap-2 bg-primary hover:bg-primary/90" size="sm">
            <Play className="h-4 w-4" /> {t('startGameBtn')}
          </Button>
          {players.length < 2 && <p className="text-[10px] text-muted-foreground text-center mt-1.5">{t('needMinPlayers')}</p>}
        </div>
      )}
    </aside>
  )
}
