import { useEffect } from 'react'
import { createFileRoute, useNavigate, useParams } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Button } from '@blinkdotnew/ui'
import { LogIn, AlertTriangle, Loader2 } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useLanguage } from '@/hooks/useLanguage'
import { useGame } from '@/hooks/useGame'
import { TopBar } from '@/components/game/TopBar'
import { PlayerList } from '@/components/game/PlayerList'
import { ChatPanel } from '@/components/game/ChatPanel'
import { RoleRevealWrapper } from '@/components/game/RoleRevealWrapper'
import { LobbyScreen } from '@/components/game/LobbyScreen'
import { NightPhase } from '@/components/game/NightPhase'
import { DayPhase } from '@/components/game/DayPhase'
import { GameOverScreen } from '@/components/game/GameOverScreen'

export const Route = createFileRoute('/play/$roomId')({
  component: GameRoomPage,
})

function GameRoomPage() {
  const { roomId } = useParams({ from: '/play/$roomId' })
  const { user, isLoading: authLoading, login } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const displayName = user?.displayName || user?.email || 'Player'
  const {
    room, players, myPlayer, phase, chatMessages,
    nightResult, voteResult, presenceUsers, timer,
    error, loading: gameLoading,
    joinRoom, startGame, killTarget, vote, sendChat,
  } = useGame(roomId, user?.id ?? '', displayName)

  const isHost = room?.hostUserId === user?.id
  const isKiller = myPlayer?.role === 'killer'
  const isAlive = myPlayer ? Number(myPlayer.isAlive) > 0 : false

  useEffect(() => {
    if (!gameLoading && room && user) joinRoom()
  }, [gameLoading, room, user])

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-dvh p-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-5 text-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-muted/50 border border-border flex items-center justify-center">
            <LogIn className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-foreground mb-2">{t('signInRequired')}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{t('signInDesc')}</p>
          </div>
          <Button onClick={login} size="lg" className="gap-2 bg-primary hover:bg-primary/90">
            <LogIn className="h-4 w-4" /> {t('signInBtn')}
          </Button>
        </motion.div>
      </div>
    )
  }

  if (gameLoading) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground">{t('loadingGame')}</p>
        </div>
      </div>
    )
  }

  if (error || !room) {
    return (
      <div className="flex items-center justify-center min-h-dvh p-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-5 text-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-foreground mb-2">{t('roomNotFoundHeader')}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{error || t('roomNotFoundDesc')}</p>
          </div>
          <Button variant="outline" onClick={() => navigate({ to: '/' })} className="gap-2">{t('backHomeBtn')}</Button>
        </motion.div>
      </div>
    )
  }

  const alivePlayers = players.filter(p => Number(p.isAlive) > 0)
  const nightTargets = isKiller ? alivePlayers.filter(p => p.userId !== user.id) : alivePlayers

  const centerContent = (
    <RoleRevealWrapper myPlayer={myPlayer}>
      {phase === 'lobby' && <LobbyScreen isHost={isHost} playerCount={players.length} />}
      {phase === 'night' && (
        <NightPhase isKiller={isKiller} isAlive={isAlive} canVoteTargets={nightTargets} timer={timer} onKillTarget={killTarget} />
      )}
      {(phase === 'day' || phase === 'voting') && (
        <DayPhase
          phase={phase === 'voting' ? 'voting' : 'day'}
          isAlive={isAlive}
          canVoteTargets={alivePlayers}
          nightResult={nightResult}
          voteResult={voteResult}
          timer={timer}
          selectedVote={myPlayer?.votedForUserId ?? null}
          onVote={vote}
        />
      )}
      {phase === 'game_over' && <GameOverScreen winner={room.winner} isKiller={isKiller} />}
    </RoleRevealWrapper>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
      className="flex flex-col h-dvh overflow-hidden">
      <TopBar room={room} presenceUsers={presenceUsers} />
      <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
        <PlayerList players={players} userId={user.id} hostUserId={room.hostUserId} isHost={isHost} roomStatus={room.status} onStartGame={startGame} />
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{centerContent}</div>
        <ChatPanel chatMessages={chatMessages} userId={user.id} isAlive={isAlive} gamePhase={phase} onSendChat={sendChat} />
      </div>
    </motion.div>
  )
}
