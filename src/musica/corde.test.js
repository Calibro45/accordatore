import { describe, expect, it } from 'vitest'
import { cordaPiuVicina, eIntonata, indicazione, trasponi } from './corde.js'
import { frequenza, nomeNota } from './note.js'

const STANDARD = [40, 45, 50, 55, 59, 64]
const OPEN_G = [38, 43, 50, 55, 59, 62]

describe('trasponi', () => {
  it('abbassa Open G di mezzo tono', () => {
    const note = trasponi(OPEN_G, -1)

    expect(note).toEqual([37, 42, 49, 54, 58, 61])
    expect(nomeNota(note[0])).toBe('C#2')
  })

  it('non modifica le note di partenza', () => {
    trasponi(STANDARD, -2)
    expect(STANDARD).toEqual([40, 45, 50, 55, 59, 64])
  })
})

describe('cordaPiuVicina', () => {
  it('riconosce ogni corda intonata', () => {
    STANDARD.forEach((nota, posizione) => {
      expect(cordaPiuVicina(frequenza(nota), STANDARD)).toBe(posizione)
    })
  })

  it('riconosce una corda scordata di un tono', () => {
    expect(cordaPiuVicina(frequenza(38), STANDARD)).toBe(0) // D2: vicina al MI basso
  })

  it('sceglie un estremo se il suono è fuori da tutte le corde', () => {
    expect(cordaPiuVicina(55, STANDARD)).toBe(0)
    expect(cordaPiuVicina(900, STANDARD)).toBe(5)
  })

  it('scambia una corda troppo scordata per quella accanto', () => {
    // È un limite noto: un LA sceso di tre semitoni è più vicino al MI.
    // In questo caso la corda va scelta a mano.
    expect(cordaPiuVicina(frequenza(42), STANDARD)).toBe(0)
  })
})

describe('eIntonata', () => {
  it('accetta fino a 3 cent, da entrambe le parti', () => {
    expect(eIntonata(-3)).toBe(true)
    expect(eIntonata(3)).toBe(true)
    expect(eIntonata(-4)).toBe(false)
    expect(eIntonata(4)).toBe(false)
  })
})

describe('indicazione', () => {
  it.each([
    [-20, 'Tendi'],
    [-4, 'Tendi'],
    [-3, 'Intonata'],
    [0, 'Intonata'],
    [3, 'Intonata'],
    [4, 'Allenta'],
  ])('con %i cent dice %s', (scarto, testo) => {
    expect(indicazione(scarto)).toBe(testo)
  })
})
