import { useState, useCallback } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { Button, Input } from '@blinkdotnew/ui'
import {
  Skull, Shield, Users, Swords, Moon, Eye, ArrowRight,
  Plus, LogIn as JoinIcon, Sparkles, Ghost, Target,
} from 'lucide-react'
import { blink } from '@/blink/client'
import { useAuth } from '@/hooks/useAuth'
import { useLanguage } from '@/hooks/useLanguage'
import type { GameRoom } from '@/types/game'

const db = {
  rooms: blink.db.table<GameRoom>('game_rooms'),
}

export const Route = createFileRoute('/')(  {
  head: () => ({
    meta: [
      { title: 'Shadow Killer — Social Deduction Game' },
      { name: 'description', content: 'A thrilling multiplayer social deduction game. Unmask the hidden killer before it\'s too late.' },
    ],
  }),
  component: Home,
})

/* ─── Floating particles background ────────────────────────────────── */
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${6 + Math.random() * 6}s`,
    size: 2 + Math.random() * 3,
  }))
  return (
    <div className="particles-bg">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          '--x': p.x, '--delay': p.delay, '--duration': p.duration,
          width: p.size, height: p.size,
        } as React.CSSProperties} />
      ))}
    </div>
  )
}

/* ─── Smoke wisps ──────────────────────────────────────────────────── */
function SmokeWisps() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-smoke"
          style={{
            width: 120 + i * 60, height: 120 + i * 60,
            left: `${15 + i * 22}%`, bottom: '-40px',
            background: `radial-gradient(circle, hsl(348 83% 47% / ${0.06 + i * 0.02}), transparent)`,
            animationDelay: `${i * 1.5}s`,
          }} />
      ))}
    </div>
  )
}

/* ─── Feature card ─────────────────────────────────────────────────── */
function FeatureCard({ icon, title, desc, delay }: {
  icon: React.ReactNode; title: string; desc: string; delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      className="glass-card rounded-2xl p-6 flex flex-col items-center text-center gap-3
                 hover:border-primary/30 transition-all duration-300 group cursor-default"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center
                      justify-center group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  )
}

/* ─── Generate a short room code ──────────────────────────────────── */
function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)]
  return code
}

/* ─── Main Home Component ─────────────────────────────────────────── */
function Home() {
  const navigate = useNavigate()
  const { user, login, isLoading: authLoading } = useAuth()
  const { language, setLanguage, t } = useLanguage()
  const [mode, setMode] = useState<'idle' | 'create' | 'join'>('idle')
  const [roomCode, setRoomCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = useCallback(async () => {
    if (!user) { login(); return }
    setLoading(true)
    setError('')
    try {
      const code = generateRoomCode()
      const room = await db.rooms.create({
        code,
        hostUserId: user.id,
        status: 'waiting',
        phase: null,
        roundNumber: 0,
        winner: null,
        maxPlayers: 10,
      })
      navigate({ to: '/play/$roomId', params: { roomId: room.id } })
    } catch {
      setError(t('failedCreateRoom'))
    } finally { setLoading(false) }
  }, [user, login, navigate, t])

  const handleJoin = useCallback(async () => {
    if (!user) { login(); return }
    if (!roomCode.trim()) { setError(t('enterRoomCode')); return }
    setLoading(true)
    setError('')
    try {
      const rooms = await db.rooms.list({ where: { code: roomCode.trim().toUpperCase() }, limit: 1 })
      if (!rooms || rooms.length === 0) { setError(t('roomNotFound')); setLoading(false); return }
      navigate({ to: '/play/$roomId', params: { roomId: rooms[0].id } })
    } catch {
      setError(t('failedJoinRoom'))
    } finally { setLoading(false) }
  }, [user, login, roomCode, navigate, t])

  return (
    <main className="relative min-h-dvh overflow-hidden bg-background">
      <Particles />
      <SmokeWisps />

      {/* Language Switcher */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
        <button
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/60 hover:bg-card border border-border/85 hover:border-primary/40 transition-all duration-300 text-xs font-semibold text-foreground backdrop-blur-sm shadow-md"
        >
          <span className="text-primary font-bold">
            {language === 'en' ? 'العربية' : 'English'}
          </span>
        </button>
      </div>

      {/* ── Ambient glow blobs ────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full
                        bg-primary/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full
                        bg-primary/5 blur-[100px]" />
      </div>

      {/* ── Content ───────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-dvh px-6 py-12">

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col items-center text-center max-w-2xl mb-12"
        >
          {/* Skull icon */}
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.4 }}
            className="w-24 h-24 rounded-3xl bg-primary/15 border-2 border-primary/30
                       flex items-center justify-center mb-8 animate-pulse-glow"
          >
            <Skull className="h-12 w-12 text-primary" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl sm:text-7xl font-bold tracking-tight mb-4 animate-text-flicker"
            style={{ fontFamily: 'var(--font-creepy)' }}
          >
            <span className="text-gradient-killer">{t('logoTitleShadow')}</span>{' '}
            <span className="text-foreground">{t('logoTitleKiller')}</span>
          </motion.h1>

          {/* Blood line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            className="blood-line w-48 mb-6"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg text-muted-foreground max-w-md leading-relaxed font-serif italic"
          >
            {t('bloodSubtitle')}
          </motion.p>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 flex items-center gap-2 px-4 py-2 rounded-full
                       bg-muted/50 border border-border text-xs text-muted-foreground"
          >
            <Users className="h-3.5 w-3.5" />
            <span>{t('badgeMode')}</span>
            <span className="text-primary">•</span>
            <span>{t('badgeTime')}</span>
          </motion.div>
        </motion.div>

        {/* ── Action Buttons / Forms ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="w-full max-w-md"
        >
          <AnimatePresence mode="wait">
            {mode === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-3"
              >
                <Button
                  onClick={() => { if (!user && !authLoading) { login(); return } setMode('create') }}
                  size="lg"
                  className="w-full h-14 text-base font-semibold gap-3 bg-primary hover:bg-primary/90
                             shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all
                             hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Plus className="h-5 w-5" /> {t('createRoomBtn')}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => { if (!user && !authLoading) { login(); return } setMode('join') }}
                  className="w-full h-14 text-base font-semibold gap-3 border-border
                             hover:border-primary/40 hover:bg-primary/5
                             hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <JoinIcon className="h-5 w-5" /> {t('joinCodeBtn')}
                </Button>
              </motion.div>
            )}

            {mode === 'create' && (
              <motion.div
                key="create"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-card rounded-2xl p-6 flex flex-col items-center gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/25
                                flex items-center justify-center">
                  <Swords className="h-7 w-7 text-primary" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{t('createGameHeader')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('createGameDesc')}
                  </p>
                </div>
                {error && (
                  <p className="text-xs text-destructive bg-destructive/10 px-3 py-1.5 rounded-lg w-full text-center">
                    {error}
                  </p>
                )}
                <div className="flex gap-3 w-full">
                  <Button
                    variant="outline"
                    className="flex-1 h-12"
                    onClick={() => { setMode('idle'); setError('') }}
                  >
                    {t('backBtn')}
                  </Button>
                  <Button
                    className="flex-1 h-12 gap-2 bg-primary hover:bg-primary/90
                               shadow-lg shadow-primary/20"
                    onClick={handleCreate}
                    disabled={loading}
                  >
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                    ) : (
                      <><Sparkles className="h-4 w-4" /> {t('createRoomBtnSubmit')}</>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}

            {mode === 'join' && (
              <motion.div
                key="join"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-card rounded-2xl p-6 flex flex-col items-center gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-muted/50 border border-border
                                flex items-center justify-center">
                  <JoinIcon className="h-7 w-7 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{t('joinGameHeader')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('joinGameDesc')}
                  </p>
                </div>
                <Input
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  placeholder={t('roomCodePlaceholder')}
                  maxLength={6}
                  className="h-14 text-center text-2xl font-mono font-bold tracking-[0.3em]
                             bg-muted/30 border-border focus:border-primary
                             placeholder:text-muted-foreground/30 placeholder:tracking-[0.3em]
                             placeholder:text-lg"
                  onKeyDown={(e) => { if (e.key === 'Enter') handleJoin() }}
                />
                {error && (
                  <p className="text-xs text-destructive bg-destructive/10 px-3 py-1.5 rounded-lg w-full text-center">
                    {error}
                  </p>
                )}
                <div className="flex gap-3 w-full">
                  <Button
                    variant="outline"
                    className="flex-1 h-12"
                    onClick={() => { setMode('idle'); setError(''); setRoomCode('') }}
                  >
                    {t('backBtn')}
                  </Button>
                  <Button
                    className="flex-1 h-12 gap-2 bg-primary hover:bg-primary/90
                               shadow-lg shadow-primary/20"
                    onClick={handleJoin}
                    disabled={loading || !roomCode.trim()}
                  >
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                    ) : (
                      <><ArrowRight className="h-4 w-4" /> {t('joinRoomBtnSubmit')}</>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Feature Cards ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full mt-16">
          <FeatureCard
            icon={<Moon className="h-5 w-5 text-primary" />}
            title={t('card1Title')}
            desc={t('card1Desc')}
            delay={1.0}
          />
          <FeatureCard
            icon={<Eye className="h-5 w-5 text-primary" />}
            title={t('card2Title')}
            desc={t('card2Desc')}
            delay={1.15}
          />
          <FeatureCard
            icon={<Target className="h-5 w-5 text-primary" />}
            title={t('card3Title')}
            desc={t('card3Desc')}
            delay={1.3}
          />
        </div>

        {/* ── How to Play ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-16 max-w-lg w-full"
        >
          <div className="blood-line w-full mb-8" />
          <h2 className="text-center text-xl font-serif font-bold text-foreground mb-8">
            {t('howToPlayTitle')}
          </h2>
          <div className="space-y-4">
            {[
              { step: '01', icon: <Plus className="h-4 w-4" />, text: t('step1') },
              { step: '02', icon: <Ghost className="h-4 w-4" />, text: t('step2') },
              { step: '03', icon: <Moon className="h-4 w-4" />, text: t('step3') },
              { step: '04', icon: <Users className="h-4 w-4" />, text: t('step4') },
              { step: '05', icon: <Shield className="h-4 w-4" />, text: t('step5') },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 + i * 0.1 }}
                className="flex items-center gap-4 px-4 py-3 rounded-xl bg-muted/30
                           border border-border/50 hover:border-primary/20 transition-colors"
              >
                <span className="text-xs font-mono font-bold text-primary/60 shrink-0">{item.step}</span>
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0
                                text-primary/70">
                  {item.icon}
                </div>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-20 text-center text-xs text-muted-foreground/50"
        >
          <p>{t('footerText')} © {new Date().getFullYear()}</p>
        </motion.footer>
      </div>
    </main>
  )
}
