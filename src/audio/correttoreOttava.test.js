import { beforeEach, describe, expect, it } from 'vitest'
import { creaCorrettoreOttava } from './correttoreOttava.js'

describe('creaCorrettoreOttava', () => {
  const MI_CANTINO = 329.6
  let correggi

  beforeEach(() => {
    correggi = creaCorrettoreOttava()
  })

  // Una corda che suona fino a "fine", una lettura ogni 20 ms, mentre il volume scende
  function suona(hz, fine) {
    for (let ora = 0; ora <= fine; ora += 20) correggi(hz, 0.004 - ora * 0.000002, ora)
  }

  it('riporta alla nota giusta un salto di una o due ottave', () => {
    suona(MI_CANTINO, 1000)

    // I valori letti davvero sull'iPhone mentre il MI cantino si spegneva
    expect(correggi(658.8, 0.0019, 1020)).toBeCloseTo(329.4)
    expect(correggi(164.9, 0.0018, 1040)).toBeCloseTo(329.8)
    expect(correggi(82.4, 0.0017, 1060)).toBeCloseTo(329.6)
  })

  it('riporta alla nota giusta la terza armonica', () => {
    suona(108.7, 1000) // un LA un po' calante

    // Valore letto davvero in una registrazione: il triplo del LA, che sembra un MI cantino
    expect(correggi(327.9, 0.0019, 1020)).toBeCloseTo(109.3)
    expect(correggi(108.7, 0.0018, 1040)).toBeCloseTo(108.7)
  })

  it('accetta l’altra ottava se c’è una nuova pennata', () => {
    suona(MI_CANTINO, 1000)
    expect(correggi(82.4, 0.004, 1020)).toBe(82.4)
  })

  it('si accorge della pennata anche se in quel momento non riconosce la nota', () => {
    suona(MI_CANTINO, 1000)
    correggi(null, 0.004, 1020)
    expect(correggi(82.4, 0.004, 1040)).toBe(82.4)
  })

  it('non corregge una nota diversa', () => {
    suona(MI_CANTINO, 1000)
    expect(correggi(246.9, 0.0019, 1020)).toBe(246.9)
  })

  it('all’inizio non si fida ancora dell’ottava', () => {
    suona(658.8, 200) // la prima lettura può essere quella sbagliata
    expect(correggi(MI_CANTINO, 0.003, 220)).toBe(MI_CANTINO)
  })

  it('senza una nota restituisce null', () => {
    expect(correggi(null, 0, 0)).toBe(null)
  })
})
