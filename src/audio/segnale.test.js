import { describe, expect, it } from 'vitest'
import { deveSuonare, NOTE_ACCORDO } from './segnale.js'
import { HZ_MASSIMI } from './filtro.js'

describe('deveSuonare', () => {
  it('tace finché nessuna corda è accordata', () => {
    expect(deveSuonare(null, null)).toBe(false)
    expect(deveSuonare(null, 40)).toBe(false)
  })

  it('suona per la prima corda accordata', () => {
    expect(deveSuonare(40, null)).toBe(true)
  })

  it('non si ripete sulla stessa corda', () => {
    expect(deveSuonare(40, 40)).toBe(false)
  })

  it('suona di nuovo quando si accorda un’altra corda', () => {
    expect(deveSuonare(45, 40)).toBe(true)
  })
})

describe('NOTE_ACCORDO', () => {
  it('ha solo note più acute di HZ_MASSIMI', () => {
    NOTE_ACCORDO.forEach((hz) => {
      expect(hz).toBeGreaterThan(HZ_MASSIMI)
    })
  })
})
