import { describe, expect, it } from 'vitest'
import { cent, descriviNota, frequenza, nomeNota, notaVicina } from './note.js'

// toBe chiede l'uguaglianza esatta. Con i numeri decimali si usa toBeCloseTo:
// il secondo valore dice quante cifre dopo la virgola devono coincidere.

describe('frequenza', () => {
  it('converte il numero MIDI in Hz', () => {
    expect(frequenza(69)).toBe(440)
    expect(frequenza(40)).toBeCloseTo(82.41, 2)
  })

  it('raddoppia salendo di un’ottava', () => {
    expect(frequenza(81)).toBeCloseTo(880)
  })
})

describe('notaVicina', () => {
  it('trova la nota anche se la corda è un po’ scordata', () => {
    expect(notaVicina(82.41)).toBe(40)
    expect(notaVicina(81)).toBe(40)
    expect(notaVicina(84)).toBe(40)
  })
})

describe('cent', () => {
  it('è positivo se crescente, negativo se calante, zero se intonato', () => {
    expect(cent(445, 440)).toBeCloseTo(19.6, 1)
    expect(cent(435, 440)).toBeCloseTo(-19.8, 1)
    expect(cent(440, 440)).toBe(0)
  })
})

describe('nomeNota', () => {
  it.each([
    [34, 'A#1'],
    [40, 'E2'],
    [59, 'B3'],
    [60, 'C4'], // l'ottava cambia dal DO, non dal LA
    [64, 'E4'],
    [69, 'A4'],
  ])('%i è %s', (midi, nome) => {
    expect(nomeNota(midi)).toBe(nome)
  })
})

describe('descriviNota', () => {
  it('restituisce nome e scarto', () => {
    const nota = descriviNota(445)

    expect(nota.nome).toBe('A4')
    expect(nota.scarto).toBeCloseTo(19.6, 1)
  })
})
