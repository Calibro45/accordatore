import { describe, expect, it } from 'vitest'
import { mediana } from './mediana.js'

describe('mediana', () => {
  it('prende il valore centrale anche se i numeri non sono in ordine', () => {
    expect(mediana([84, 82, 83])).toBe(83)
  })

  it('ordina i numeri per valore e non come testo', () => {
    expect(mediana([110, 82, 98])).toBe(98)
  })

  it('con un numero pari di valori non inventa una via di mezzo', () => {
    expect(mediana([82, 164])).toBe(82)
  })

  it('ignora un salto di ottava', () => {
    expect(mediana([82, 82, 164, 82, 83])).toBe(82)
  })

  it('non modifica l’array ricevuto', () => {
    const valori = [3, 1, 2]
    mediana(valori)
    expect(valori).toEqual([3, 1, 2])
  })
})
