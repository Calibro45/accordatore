import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cambiaStrumento, leggiPreferenze, salvaPreferenze } from './preferenze.js'

const PREDEFINITE = {
  strumento: 'chitarra',
  accordatura: 'standard',
  trasposizione: 0,
  suono: true,
}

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
    const scelte = {
      strumento: 'chitarra',
      accordatura: 'openG',
      trasposizione: -1,
      suono: false,
    }
    salvaPreferenze(scelte)
    expect(leggiPreferenze()).toEqual(scelte)
  })

  it.each(['{rovinato', 'null', '42', '[]'])('ignora il dato non valido %s', (testo) => {
    salvato = testo
    expect(leggiPreferenze()).toEqual(PREDEFINITE)
  })

  it('sostituisce solo il valore che non esiste', () => {
    // Partiamo da scelte valide e ne roviniamo una alla volta
    const scelte = {
      strumento: 'chitarra',
      accordatura: 'openG',
      trasposizione: -2,
      suono: false,
    }

    salvato = JSON.stringify({ ...scelte, strumento: 'violino' })
    expect(leggiPreferenze()).toEqual(scelte)

    salvato = JSON.stringify({ ...scelte, accordatura: 'inventata' })
    expect(leggiPreferenze()).toEqual({ ...scelte, accordatura: 'standard' })

    salvato = JSON.stringify({ ...scelte, trasposizione: 7 })
    expect(leggiPreferenze()).toEqual({ ...scelte, trasposizione: 0 })

    salvato = JSON.stringify({ ...scelte, suono: 'forse' })
    expect(leggiPreferenze()).toEqual({ ...scelte, suono: true })
  })

  it('non usa sul basso un’accordatura della chitarra', () => {
    salvato = JSON.stringify({ ...PREDEFINITE, strumento: 'basso', accordatura: 'openG' })
    expect(leggiPreferenze()).toEqual({
      ...PREDEFINITE,
      strumento: 'basso',
      accordatura: 'bassoStandard',
    })
  })

  it('accende il suono se i dati salvati sono di una versione precedente', () => {
    salvato = '{"strumento": "chitarra", "accordatura": "openD", "trasposizione": -1}'
    expect(leggiPreferenze()).toEqual({
      strumento: 'chitarra',
      accordatura: 'openD',
      trasposizione: -1,
      suono: true,
    })
  })

  it('sceglie la chitarra se i dati salvati non hanno lo strumento', () => {
    salvato = '{"accordatura": "openG", "trasposizione": -1, "suono": false}'
    expect(leggiPreferenze()).toEqual({
      strumento: 'chitarra',
      accordatura: 'openG',
      trasposizione: -1,
      suono: false,
    })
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

describe('cambiaStrumento', () => {
  const scelte = { strumento: 'chitarra', accordatura: 'openG', trasposizione: -1, suono: false }

  it('torna all’accordatura predefinita e lascia il resto com’è', () => {
    const basso = { ...scelte, strumento: 'basso', accordatura: 'bassoStandard' }
    expect(cambiaStrumento(scelte, 'basso')).toEqual(basso)
    expect(cambiaStrumento(basso, 'chitarra')).toEqual({ ...scelte, accordatura: 'standard' })
  })

  it('resta in cromatica', () => {
    const cromatica = { ...scelte, accordatura: 'cromatica' }
    expect(cambiaStrumento(cromatica, 'basso')).toEqual({ ...cromatica, strumento: 'basso' })
  })
})
