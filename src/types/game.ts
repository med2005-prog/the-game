export interface GameRoom {
  id: string
  code: string
  hostUserId: string
  status: 'waiting' | 'playing' | 'finished'
  phase: 'night' | 'day' | 'voting' | 'results' | null
  roundNumber: number
  winner: 'citizens' | 'killer' | null
  maxPlayers: number
  createdAt: string
}

export interface GamePlayer {
  id: string
  roomId: string
  userId: string
  role: 'citizen' | 'killer'
  isAlive: string
  votedForUserId: string | null
  displayName: string
  joinedAt: string
}

export type GamePhase = 'lobby' | 'role_reveal' | 'night' | 'day' | 'voting' | 'results' | 'game_over'

export interface ChatMessage {
  id: string
  userId: string
  displayName: string
  text: string
  timestamp: number
  isSystem?: boolean
}
