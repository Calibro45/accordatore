import { beforeEach, describe, expect, it } from 'vitest'
import { creaStabilizzatore } from './stabilizzatore.js'

describe('creaStabilizzatore', () => {
  let stabilizza

  // Ogni test parte da uno stabilizzatore nuovo, senza letture ricordate
  beforeEach(() => {
    stabilizza = creaStabilizzatore()
  })

  // Invia più letture, una ogni 16 ms come sullo schermo, e restituisce l'ultimo risultato
  function invia(letture, inizio = 0) {
    let risultato
    letture.forEach((hz, i) => {
      risultato = stabilizza(hz, inizio + i * 16)
    })
    return risultato
  }

  it('all’inizio, senza suono, non mostra nulla', () => {
    expect(invia([null, null])).toBe(null)
  })

  it('ignora un rumore isolato', () => {
    expect(invia([110, null, null])).toBe(null)
  })

  it('non si muove per una lettura sballata', () => {
    expect(invia([110, 110, 110, 110, 220])).toBe(110)
  })

  it('segue la nota nuova quando si cambia corda', () => {
    expect(invia([82, 82, 82, 82, 82, 82, 82, 110, 110, 110, 110])).toBe(110)
  })

  it('mantiene la nota per un secondo dopo che il suono si è spento', () => {
    invia([110, 110, 110]) // l'ultima lettura arriva a 32 ms

    expect(stabilizza(null, 1032)).toBe(110)
    expect(stabilizza(null, 1033)).toBe(null)
  })

  it('dopo il silenzio riparte da zero', () => {
    invia([82, 82, 82, 82, 82])
    stabilizza(null, 2000)

    expect(invia([110, 110, 110], 3000)).toBe(110)
  })
})
