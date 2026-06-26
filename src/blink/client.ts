import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'shadow-killer-game-zhldkklu',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_aBXXHTU8nvg8vblyO1GaQ5XRWLjElL2j',
  authRequired: false,
  auth: { mode: 'managed' },
})
