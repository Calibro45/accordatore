import { describe, expect, it } from 'vitest'
import { letturaValida } from './filtro.js'

describe('letturaValida', () => {
  it('accetta una corda che suona bene', () => {
    expect(letturaValida(82.41, 0.98)).toBe(true)
  })

  it('accetta la nota più grave prevista, A#1', () => {
    expect(letturaValida(58.27, 0.95)).toBe(true)
  })

  it('scarta un suono poco chiaro', () => {
    expect(letturaValida(82.41, 0.5)).toBe(false)
  })

  it('scarta le frequenze fuori dalla chitarra', () => {
    expect(letturaValida(30, 0.98)).toBe(false)
    expect(letturaValida(3000, 0.98)).toBe(false)
  })

  it('scarta il silenzio', () => {
    // Quando non trova nulla, pitchy restituisce 0 Hz con chiarezza 0
    expect(letturaValida(0, 0)).toBe(false)
  })
})
