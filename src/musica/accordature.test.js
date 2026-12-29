import { describe, expect, it } from 'vitest'
import { ACCORDATURE } from './accordature.js'
import { nomeNota } from './note.js'

// Da un'accordatura ai nomi delle sue corde: più facili da controllare dei numeri
function nomiCorde(id) {
  const accordatura = ACCORDATURE.find((una) => una.id === id)
  return accordatura.note.map(nomeNota).join(' ')
}

describe('ACCORDATURE', () => {
  it.each([
    ['standard', 'E2 A2 D3 G3 B3 E4'],
    ['dropD', 'D2 A2 D3 G3 B3 E4'],
    ['doubleDropD', 'D2 A2 D3 G3 B3 D4'],
    ['dropC', 'C2 G2 C3 F3 A3 D4'],
    ['openG', 'D2 G2 D3 G3 B3 D4'],
    ['openD', 'D2 A2 D3 F#3 A3 D4'],
    ['openE', 'E2 B2 E3 G#3 B3 E4'],
    ['openC', 'C2 G2 C3 G3 C4 E4'],
    ['openA', 'E2 A2 E3 A3 C#4 E4'],
    ['dadgad', 'D2 A2 D3 G3 A3 D4'],
  ])('%s ha le corde %s', (id, nomi) => {
    expect(nomiCorde(id)).toBe(nomi)
  })

  // I controlli da qui in poi valgono anche per le accordature aggiunte in futuro
  it('ogni accordatura ha sei corde, tranne la cromatica', () => {
    const conCorde = ACCORDATURE.filter((accordatura) => accordatura.id !== 'cromatica')
    conCorde.forEach(({ note }) => expect(note).toHaveLength(6))
  })

  it('la cromatica non ha corde', () => {
    const cromatica = ACCORDATURE.find((accordatura) => accordatura.id === 'cromatica')
    expect(cromatica.note).toHaveLength(0)
  })

  it('non ci sono id ripetuti', () => {
    const id = ACCORDATURE.map((accordatura) => accordatura.id)
    // Un Set elimina i doppioni: se la dimensione non cambia, non ce n'erano
    expect(new Set(id).size).toBe(id.length)
  })
})
