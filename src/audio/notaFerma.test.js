import { beforeEach, describe, expect, it } from 'vitest'
import { creaControlloFerma } from './notaFerma.js'

describe('creaControlloFerma', () => {
  let controllaFerma

  beforeEach(() => {
    controllaFerma = creaControlloFerma()
  })

  // Frequenza che dista dal LA (110 Hz) i cent indicati
  const la = (cent) => 110 * 2 ** (cent / 1200)

  // Una lettura ogni 20 ms, da "inizio" a "fine" compresi, che scivola da un valore all'altro.
  // Restituisce tutte le risposte, in ordine.
  function suona({ inizio, fine, da, a = da }) {
    const risposte = []
    for (let ora = inizio; ora <= fine; ora += 20) {
      const percorso = (ora - inizio) / (fine - inizio) // va da 0 a 1
      risposte.push(controllaFerma(la(da + (a - da) * percorso), ora))
    }
    return risposte
  }

  it('aspetta 900 millisecondi prima di dire che la nota è ferma', () => {
    expect(suona({ inizio: 0, fine: 880, da: 0 })).not.toContain(true)
    expect(controllaFerma(la(0), 900)).toBe(true)
  })

  it('non si fa ingannare da una nota che sta ancora scendendo', () => {
    // Da +4 a -4 cent in un secondo: attraversa la zona giusta senza fermarsi
    expect(suona({ inizio: 0, fine: 1000, da: 4, a: -4 })).not.toContain(true)
  })

  it('non si fa ingannare nemmeno se la nota scende piano', () => {
    // Il MI basso, dopo la prima discesa veloce, cala ancora di circa 3 cent al secondo
    expect(suona({ inizio: 0, fine: 2000, da: 1, a: -5 })).not.toContain(true)
  })

  it('non si fa ingannare da una breve sosta durante la discesa', () => {
    // Visto su iPhone: il MI basso si ferma mezzo secondo a -2 cent, poi scende fino a -6
    expect(suona({ inizio: 0, fine: 600, da: -2 })).not.toContain(true)
    expect(suona({ inizio: 620, fine: 1400, da: -2, a: -6 })).not.toContain(true)
  })

  it('una nota trattenuta non diventa ferma da sola', () => {
    suona({ inizio: 0, fine: 300, da: 0 })
    expect(controllaFerma(null, 600)).toBe(false)
    expect(controllaFerma(null, 1200)).toBe(false)
  })

  it('una nota già ferma resta ferma mentre è trattenuta', () => {
    suona({ inizio: 0, fine: 900, da: 0 })
    expect(controllaFerma(null, 1200)).toBe(true)
  })

  it('dopo una pausa ricomincia a contare', () => {
    suona({ inizio: 0, fine: 900, da: 0 })
    controllaFerma(null, 1100)
    expect(controllaFerma(la(0), 1400)).toBe(false)
  })

  it('una lettura mancata non azzera il conto', () => {
    suona({ inizio: 0, fine: 240, da: 0 })
    controllaFerma(null, 260)
    expect(suona({ inizio: 280, fine: 900, da: 0 }).at(-1)).toBe(true)
  })

  it('considera ferma una nota che si muove appena più di un cent', () => {
    // Visto in una registrazione: un LA accordato si spostava di poco più di 1 cent in 0,9 secondi
    expect(suona({ inizio: 0, fine: 900, da: 0, a: -1.15 }).at(-1)).toBe(true)
  })

  it('sopporta un piccolo tremolio, ma non un vero movimento', () => {
    suona({ inizio: 0, fine: 900, da: 0 })
    expect(controllaFerma(la(0.5), 920)).toBe(true)
    expect(controllaFerma(la(2), 940)).toBe(false)
  })

  it('considera ferma una nota che si sposta di 2,5 cent in 1,5 secondi', () => {
    const risposte = suona({ inizio: 0, fine: 1500, da: 0, a: 2.5 })
    expect(risposte.at(-1)).toBe(true)
    expect(risposte.slice(0, -1)).not.toContain(true)
  })
})
