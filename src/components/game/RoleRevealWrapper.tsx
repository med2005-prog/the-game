import { useState } from 'react'
import type { GamePlayer } from '@/types/game'
import { RoleReveal } from './RoleReveal'

interface RoleRevealWrapperProps {
  myPlayer: GamePlayer | null
  children: React.ReactNode
}

export function RoleRevealWrapper({ myPlayer, children }: RoleRevealWrapperProps) {
  const [roleRevealed, setRoleRevealed] = useState(false)
  if (!roleRevealed && myPlayer) return <RoleReveal myPlayer={myPlayer} onComplete={() => setRoleRevealed(true)} />
  return <>{children}</>
}
