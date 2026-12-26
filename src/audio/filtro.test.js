import { describe, expect, it } from 'vitest'
import { cambiaAbbastanza, letturaValida } from './filtro.js'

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

describe('cambiaAbbastanza', () => {
  it('ignora uno spostamento troppo piccolo per vedersi', () => {
    expect(cambiaAbbastanza(110, 110.01)).toBe(false) // circa 0,16 cent
  })

  it('si accorge di uno spostamento visibile, in su e in giù', () => {
    expect(cambiaAbbastanza(110, 110.1)).toBe(true) // circa 1,6 cent
    expect(cambiaAbbastanza(110, 109.9)).toBe(true)
  })

  it('si accorge quando la nota appare o sparisce', () => {
    expect(cambiaAbbastanza(null, 110)).toBe(true)
    expect(cambiaAbbastanza(110, null)).toBe(true)
    expect(cambiaAbbastanza(null, null)).toBe(false)
  })
})
