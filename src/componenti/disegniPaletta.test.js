import { describe, expect, it } from 'vitest'
import { STRUMENTI, accordatureDi } from '../musica/strumenti.js'
import { DISEGNI } from './disegniPaletta.js'

// Quante chiavette ci sono da un lato della paletta
function chiavette(strumento, lato) {
  return DISEGNI[strumento].corde.filter((corda) => corda.lato === lato).length
}

describe('DISEGNI', () => {
  // Se si aggiunge uno strumento e ci si dimentica il disegno, questo test lo dice
  it.each(STRUMENTI)('$id ha un disegno, con una corda per ogni nota', ({ id }) => {
    expect(DISEGNI[id]).toBeDefined()

    const conCorde = accordatureDi(id).filter(({ note }) => note.length > 0) // toglie la cromatica
    conCorde.forEach(({ note }) => {
      expect(DISEGNI[id].corde).toHaveLength(note.length)
    })
  })

  it('la chitarra ha tre chiavette per lato', () => {
    expect(chiavette('chitarra', 'sinistra')).toBe(3)
    expect(chiavette('chitarra', 'destra')).toBe(3)
  })

  it('il basso ha quattro chiavette su un solo lato', () => {
    expect(chiavette('basso', 'sinistra')).toBe(4)
    expect(chiavette('basso', 'destra')).toBe(0)
  })
})
