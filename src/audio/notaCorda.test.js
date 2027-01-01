import { describe, expect, it } from 'vitest'
import { creaArmoniche, DURATA } from './notaCorda.js'

describe('creaArmoniche', () => {
  it('parte dalla fondamentale, la più forte e la più lunga', () => {
    const [fondamentale] = creaArmoniche(110)
    expect(fondamentale).toEqual({ hz: 110, forza: 1, durata: DURATA })
  })

  it('rende le armoniche acute più deboli e più brevi', () => {
    const armoniche = creaArmoniche(110)
    // slice(1) salta la prima, che non ha nessuna armonica prima di sé
    armoniche.slice(1).forEach((armonica, posizione) => {
      const precedente = armoniche[posizione]
      expect(armonica.forza).toBeLessThan(precedente.forza)
      expect(armonica.durata).toBeLessThan(precedente.durata)
    })
  })

  it('dà più armoniche alle corde gravi, che il telefono rende peggio', () => {
    const miBasso = creaArmoniche(41.2)
    const miCantino = creaArmoniche(329.63)
    expect(miBasso.length).toBeGreaterThan(miCantino.length)
  })

  it('ha solo multipli interi della fondamentale', () => {
    const armoniche = creaArmoniche(110)
    armoniche.forEach(({ hz }) => {
      expect(hz % 110).toBe(0)
    })
  })
})
