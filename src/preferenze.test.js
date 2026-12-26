import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { leggiPreferenze, salvaPreferenze } from './preferenze.js'

const PREDEFINITE = { accordatura: 'standard', trasposizione: 0 }

// I test girano in Node, non nel browser: al posto di localStorage mettiamo
// una copia finta, che conserva un solo testo.
let salvato

beforeEach(() => {
  salvato = null
  vi.stubGlobal('localStorage', {
    getItem: () => salvato,
    setItem: (chiave, testo) => {
      salvato = testo
    },
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('preferenze', () => {
  it('alla prima apertura usa quelle predefinite', () => {
    expect(leggiPreferenze()).toEqual(PREDEFINITE)
  })

  it('rilegge ciò che è stato salvato', () => {
    salvaPreferenze({ accordatura: 'openG', trasposizione: -1 })
    expect(leggiPreferenze()).toEqual({ accordatura: 'openG', trasposizione: -1 })
  })

  it.each(['{rovinato', 'null', '42', '[]'])('ignora il dato non valido %s', (testo) => {
    salvato = testo
    expect(leggiPreferenze()).toEqual(PREDEFINITE)
  })

  it('sostituisce solo il valore che non esiste', () => {
    salvato = '{"accordatura":"inventata","trasposizione":-2}'
    expect(leggiPreferenze()).toEqual({ accordatura: 'standard', trasposizione: -2 })

    salvato = '{"accordatura":"openG","trasposizione":7}'
    expect(leggiPreferenze()).toEqual({ accordatura: 'openG', trasposizione: 0 })
  })

  it('non si blocca se il browser vieta l’archivio', () => {
    const vietato = () => {
      throw new Error('vietato')
    }
    vi.stubGlobal('localStorage', { getItem: vietato, setItem: vietato })

    expect(leggiPreferenze()).toEqual(PREDEFINITE)
    expect(() => salvaPreferenze(PREDEFINITE)).not.toThrow()
  })
})
