import { useState, useEffect } from 'react'
import { blink } from '@/blink/client'

interface AuthUser {
  id: string
  email: string | null
  displayName: string | null
  avatarUrl: string | null
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      if (state.user) {
        setUser({
          id: state.user.id,
          email: state.user.email ?? null,
          displayName: state.user.displayName ?? null,
          avatarUrl: state.user.avatarUrl ?? null,
        })
      } else {
        setUser(null)
      }
      if (!state.isLoading) setIsLoading(false)
    })
    return unsubscribe
  }, [])

  const login = () => blink.auth.login()
  const logout = () => blink.auth.logout()

  return { user, isLoading, login, logout }
}
