import { useState, useEffect, useCallback, useRef } from 'react'
import { blink } from '@/blink/client'
import type { GameRoom, GamePlayer, ChatMessage } from '@/types/game'

const db = {
  rooms: blink.db.table<GameRoom>('game_rooms'),
  players: blink.db.table<GamePlayer>('game_players'),
}

export function useGame(roomId: string, userId: string, displayName: string) {
  const [room, setRoom] = useState<GameRoom | null>(null)
  const [players, setPlayers] = useState<GamePlayer[]>([])
  const [myPlayer, setMyPlayer] = useState<GamePlayer | null>(null)
  const [phase, setPhase] = useState<'lobby' | 'role_reveal' | 'night' | 'day' | 'voting' | 'results' | 'game_over'>('lobby')
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [nightResult, setNightResult] = useState<{ killed: string | null; killedName: string | null }>({ killed: null, killedName: null })
  const [voteResult, setVoteResult] = useState<{ eliminated: string | null; eliminatedName: string | null; role: string | null }>({ eliminated: null, eliminatedName: null, role: null })
  const [presenceUsers, setPresenceUsers] = useState<{ userId: string; metadata?: Record<string, unknown>; joinedAt: number; lastSeen: number }[]>([])
  const [timer, setTimer] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const channelRef = useRef<ReturnType<typeof blink.realtime.channel> | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const loadRoom = useCallback(async () => {
    try {
      const [roomData, playersData] = await Promise.all([db.rooms.get(roomId), db.players.list({ where: { roomId } })])
      if (roomData) {
        setRoom(roomData)
        if (roomData.status === 'waiting') setPhase('lobby')
        else if (roomData.status === 'playing') {
          if (roomData.phase === 'night') setPhase('night')
          else if (roomData.phase === 'day') setPhase('day')
          else if (roomData.phase === 'voting') setPhase('voting')
          else if (roomData.phase === 'results') setPhase('results')
          else setPhase('role_reveal')
        } else if (roomData.status === 'finished') setPhase('game_over')
      }
      if (playersData) {
        setPlayers(playersData)
        setMyPlayer(playersData.find(p => p.userId === userId) || null)
      }
    } catch { setError('Failed to load game data') }
    finally { setLoading(false) }
  }, [roomId, userId])

  const joinRoom = useCallback(async () => {
    try {
      const existing = await db.players.list({ where: { roomId, userId }, limit: 1 })
      if (!existing || existing.length === 0) {
        const newPlayer = await db.players.create({ roomId, userId, role: 'citizen', isAlive: '1', displayName })
        setMyPlayer(newPlayer)
        if (channelRef.current) channelRef.current.publish('player_joined', { playerId: newPlayer.id, displayName })
      } else { setMyPlayer(existing[0]) }
    } catch { setError('Failed to join room') }
  }, [roomId, userId, displayName])

  const startTimer = useCallback((seconds: number, onEnd: () => void) => {
    setTimer(seconds)
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setTimer(prev => { if (prev <= 1) { if (timerRef.current) clearInterval(timerRef.current); onEnd(); return 0 } return prev - 1 })
    }, 1000)
  }, [])

  const startGame = useCallback(async () => {
    if (!room || room.hostUserId !== userId) return
    const alivePlayers = players.filter(p => Number(p.isAlive) > 0)
    if (alivePlayers.length < 2) return
    const shuffled = [...alivePlayers].sort(() => Math.random() - 0.5)
    await db.players.update(shuffled[0].id, { role: 'killer' })
    await db.rooms.update(roomId, { status: 'playing', phase: 'night', roundNumber: 1 })
    if (channelRef.current) channelRef.current.publish('game_started', {})
    await loadRoom()
  }, [room, userId, players, roomId, loadRoom])

  const killTarget = useCallback(async (targetPlayerId: string) => {
    if (!myPlayer || myPlayer.role !== 'killer') return
    try {
      await db.players.update(targetPlayerId, { isAlive: '0' })
      const target = players.find(p => p.id === targetPlayerId)
      await db.rooms.update(roomId, { phase: 'day' })
      setNightResult({ killed: targetPlayerId, killedName: target?.displayName || 'Unknown' })
      if (channelRef.current) {
        channelRef.current.publish('night_result', { killed: targetPlayerId, killedName: target?.displayName || 'Unknown' })
        channelRef.current.publish('phase_change', { phase: 'day' })
      }
      await loadRoom()
    } catch { setError('Failed to perform action') }
  }, [myPlayer, players, roomId, loadRoom])

  const vote = useCallback(async (targetPlayerId: string) => {
    if (!myPlayer || Number(myPlayer.isAlive) === 0) return
    try {
      await db.players.update(myPlayer.id, { votedForUserId: targetPlayerId })
      if (channelRef.current) channelRef.current.publish('vote_cast', { voterId: myPlayer.id, targetId: targetPlayerId })
    } catch { setError('Failed to vote') }
  }, [myPlayer])

  const sendChat = useCallback(async (text: string) => {
    if (!myPlayer || !text.trim() || Number(myPlayer.isAlive) === 0) return
    if (channelRef.current) channelRef.current.publish('chat', { text: text.trim(), displayName, userId })
  }, [myPlayer, displayName, userId])

  const resolveVotes = useCallback(async () => {
    const freshPlayers = await db.players.list({ where: { roomId } })
    const alive = freshPlayers.filter(p => Number(p.isAlive) > 0)
    const voteCounts: Record<string, number> = {}
    alive.forEach(p => { if (p.votedForUserId) voteCounts[p.votedForUserId] = (voteCounts[p.votedForUserId] || 0) + 1 })
    let maxVotes = 0, eliminatedId: string | null = null
    Object.entries(voteCounts).forEach(([pid, count]) => { if (count > maxVotes) { maxVotes = count; eliminatedId = pid } })
    if (eliminatedId) {
      const eliminated = freshPlayers.find(p => p.id === eliminatedId)
      await db.players.update(eliminatedId, { isAlive: '0' })
      const updatedPlayers = await db.players.list({ where: { roomId } })
      const aliveAfter = updatedPlayers.filter(p => Number(p.isAlive) > 0)
      const killerAlive = aliveAfter.find(p => p.role === 'killer')
      let winner: string | null = null
      if (!killerAlive) winner = 'citizens'
      else if (aliveAfter.length <= 1) winner = 'killer'
      const newPhase = winner ? 'results' : 'night'
      const newStatus = winner ? 'finished' : 'playing'
      await db.rooms.update(roomId, { phase: newPhase, status: newStatus, winner: winner || undefined, roundNumber: room ? room.roundNumber + 1 : 1 })
      if (channelRef.current) {
        channelRef.current.publish('vote_result', { eliminated: eliminatedId, eliminatedName: eliminated?.displayName || 'Unknown', role: eliminated?.role || 'citizen', winner })
        if (winner) channelRef.current.publish('game_over', { winner })
        else channelRef.current.publish('phase_change', { phase: 'night' })
      }
    } else {
      await db.rooms.update(roomId, { phase: 'night', roundNumber: room ? room.roundNumber + 1 : 1 })
      if (channelRef.current) channelRef.current.publish('phase_change', { phase: 'night' })
    }
  }, [roomId, room])

  useEffect(() => {
    if (!userId || !roomId) return
    let mounted = true
    let channel: ReturnType<typeof blink.realtime.channel> | null = null
    const connect = async () => {
      try {
        channel = blink.realtime.channel(`game-${roomId}`)
        channelRef.current = channel
        await channel.subscribe({ userId, metadata: { displayName } })
        channel.onPresence((users) => { if (mounted) setPresenceUsers(users) })
        channel.onMessage((msg) => {
          if (!mounted) return
          switch (msg.type) {
            case 'player_joined': case 'game_started': case 'phase_change': loadRoom(); break
            case 'night_result': setNightResult({ killed: msg.data.killed, killedName: msg.data.killedName }); loadRoom(); break
            case 'vote_result': setVoteResult({ eliminated: msg.data.eliminated, eliminatedName: msg.data.eliminatedName, role: msg.data.role }); loadRoom(); break
            case 'game_over': loadRoom(); break
            case 'chat': setChatMessages(prev => [...prev, { id: msg.id, userId: msg.userId, displayName: msg.metadata?.displayName || 'Unknown', text: msg.data.text, timestamp: msg.timestamp }]); break
            case 'vote_cast': loadRoom(); break
          }
        })
        const history = await channel.getMessages({ limit: 50 })
        if (mounted) {
          const chatMsgs: ChatMessage[] = []
          history.forEach((msg) => {
            if (msg.type === 'chat') chatMsgs.push({ id: msg.id, userId: msg.userId, displayName: msg.metadata?.displayName || 'Unknown', text: msg.data.text, timestamp: msg.timestamp })
            else if (msg.type === 'night_result') setNightResult({ killed: msg.data.killed, killedName: msg.data.killedName })
            else if (msg.type === 'vote_result') setVoteResult({ eliminated: msg.data.eliminated, eliminatedName: msg.data.eliminatedName, role: msg.data.role })
          })
          setChatMessages(chatMsgs)
        }
      } catch { if (mounted) setError('Connection failed') }
    }
    connect()
    loadRoom()
    return () => { mounted = false; channel?.unsubscribe(); channelRef.current = null; if (timerRef.current) clearInterval(timerRef.current) }
  }, [userId, roomId, displayName])

  return { room, players, myPlayer, phase, setPhase, chatMessages, nightResult, voteResult, presenceUsers, timer, error, loading, joinRoom, startGame, killTarget, vote, sendChat, resolveVotes, startTimer, loadRoom }
}
