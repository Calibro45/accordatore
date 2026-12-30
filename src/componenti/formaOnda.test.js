import { describe, expect, it } from 'vitest'
import { VOLUME_MINIMO } from '../audio/filtro.js'
import { ampiezzaOnda, avvicina, altezzaOnda } from './formaOnda.js'

describe('ampiezzaOnda', () => {
  it('è zero nel silenzio, e anche quando il volume è proprio zero', () => {
    expect(ampiezzaOnda(VOLUME_MINIMO)).toBe(0)
    expect(ampiezzaOnda(0)).toBe(0)
  })

  it('cresce con il volume', () => {
    expect(ampiezzaOnda(0.003)).toBeGreaterThan(ampiezzaOnda(0.0005))
  })

  it('non supera 1, nemmeno con un suono fortissimo', () => {
    expect(ampiezzaOnda(0.5)).toBe(1)
  })
})

describe('avvicina', () => {
  it('va verso l’obiettivo senza superarlo', () => {
    const dopo = avvicina(0, 1, 16)
    expect(dopo).toBeGreaterThan(0)
    expect(dopo).toBeLessThan(1)
  })

  it('arriva allo stesso punto con un fotogramma lungo o due corti', () => {
    expect(avvicina(avvicina(0, 1, 8), 1, 8)).toBeCloseTo(avvicina(0, 1, 16))
  })
})

describe('altezzaOnda', () => {
  it('è zero quando lo scarto è zero', () => {
    expect(altezzaOnda(0)).toBe(0)
  })

  it('Onda calante negativa sotto la linea, crescente positiva sopra', () => {
    expect(altezzaOnda(-10)).toBeLessThan(0)
    expect(altezzaOnda(10)).toBeGreaterThan(0)
  })

  it('Oltre +-50 cent non esce dalla fascia, a 200 vale 1 o -1', () => {
    expect(altezzaOnda(-200)).toBe(-1)
    expect(altezzaOnda(200)).toBe(1)
  })
})
