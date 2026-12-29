import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { leggiPreferenze, salvaPreferenze } from './preferenze.js'

const PREDEFINITE = { accordatura: 'standard', trasposizione: 0, suono: true }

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
    const scelte = { accordatura: 'openG', trasposizione: -1, suono: false }
    salvaPreferenze(scelte)
    expect(leggiPreferenze()).toEqual(scelte)
  })

  it.each(['{rovinato', 'null', '42', '[]'])('ignora il dato non valido %s', (testo) => {
    salvato = testo
    expect(leggiPreferenze()).toEqual(PREDEFINITE)
  })

  it('sostituisce solo il valore che non esiste', () => {
    salvato = '{"accordatura":"inventata","trasposizione":-2,"suono":false}'
    expect(leggiPreferenze()).toEqual({ accordatura: 'standard', trasposizione: -2, suono: false })

    salvato = '{"accordatura":"openG","trasposizione":7,"suono":false}'
    expect(leggiPreferenze()).toEqual({ accordatura: 'openG', trasposizione: 0, suono: false })

    salvato = '{"accordatura":"openG","trasposizione":-2,"suono":"forse"}'
    expect(leggiPreferenze()).toEqual({ accordatura: 'openG', trasposizione: -2, suono: true })
  })

  it('accende il suono se i dati salvati sono di una versione precedente', () => {
    salvato = '{"accordatura": "openD", "trasposizione": -1}'
    expect(leggiPreferenze()).toEqual({ accordatura: 'openD', trasposizione: -1, suono: true })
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
