import { describe, expect, it } from 'vitest'
import { impostaSessione } from './sessioneAudio.js'

describe('impostaSessione', () => {
  it('browser con audioSession imposta il tipo playback', () => {
    const browser = { audioSession: { type: 'auto' } }
    impostaSessione('playback', browser)
    expect(browser.audioSession.type).toBe('playback')
  })

  it('non dà errore se il browser non ha audioSession', () => {
    const browser = {}
    expect(() => impostaSessione('auto', browser)).not.toThrow()
  })
})
