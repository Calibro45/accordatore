import { describe, expect, it } from 'vitest'
import { STRUMENTI } from '../musica/strumenti.js'
import { creaRilevatore } from './creaRilevatore.js'

const DIMENSIONE = 4096
const CAMPIONI_AL_SECONDO = 48000
const LA_BASSO = 55

// Il LA del basso come può sentirlo un microfono piccolo: la nota di base arriva debole
// (0,2) e l'ottava sopra forte (1).
function laConPochiBassi() {
  return Float32Array.from({ length: DIMENSIONE }, (_, i) => {
    const angolo = (2 * Math.PI * LA_BASSO * i) / CAMPIONI_AL_SECONDO
    return 0.01 * (0.2 * Math.sin(angolo) + Math.sin(2 * angolo))
  })
}

function leggi(sogliaPicco) {
  const rilevatore = creaRilevatore(DIMENSIONE, sogliaPicco)
  const [hz] = rilevatore.findPitch(laConPochiBassi(), CAMPIONI_AL_SECONDO)
  return hz
}

describe('creaRilevatore', () => {
  it('con la soglia del basso non legge la nota un’ottava sopra', () => {
    const basso = STRUMENTI.find(({ id }) => id === 'basso')
    expect(leggi(basso.sogliaPicco)).toBeCloseTo(LA_BASSO, 0)
  })

  it('con una soglia più bassa sbaglierebbe ottava', () => {
    // Dimostra che il suono di prova è davvero un caso difficile
    expect(leggi(0.9)).toBeCloseTo(LA_BASSO * 2, 0)
  })

  it('ignora un suono troppo debole', () => {
    const silenzio = new Float32Array(DIMENSIONE)
    expect(creaRilevatore(DIMENSIONE, 0.9).findPitch(silenzio, CAMPIONI_AL_SECONDO)).toEqual([0, 0])
  })
})
