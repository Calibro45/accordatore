import { PitchDetector } from 'pitchy'
import { useCallback, useEffect, useRef, useState } from 'react'
import { creaCorrettoreOttava } from './correttoreOttava.js'
import { cambiaAbbastanza, letturaValida, VOLUME_MINIMO } from './filtro.js'
import { creaControlloFerma } from './notaFerma.js'
import { creaStabilizzatore } from './stabilizzatore.js'
import { calcolaVolume } from './volume.js'

// Fuori dal componente, così è sempre lo stesso oggetto
const NESSUNA_NOTA = { hz: null, ferma: false }

/**
 * Legge di continuo un AnalyserNode, scartando le frequenze sotto hzMinimi.
 * Restituisce { hz, ferma, ignoraPer }:
 *
 * hz:    la frequenza della nota, già stabilizzata, oppure null se non c'è una nota riconoscibile
 * ferma: true se la nota si è assestata, false se si sta ancora muovendo
 * ignoraPer: funzione che sospende le letture per un certo numero di millisecondi. Serve quando
 *            è l'app a fare rumore. Intanto resta visibile l'ultima nota.
 */
export function usePitch(analyser, hzMinimi) {
  const [lettura, setLettura] = useState(NESSUNA_NOTA)
  const ignoraFino = useRef(0) // l'ora, in millisecondi, in cui si ricomincia a leggere

  // useCallback fa sì che la funzione sia sempre la stessa a ogni ridisegno: chi la usa
  // in un useEffect non lo farebbe ripartire ogni volta per niente.
  const ignoraPer = useCallback((millisecondi) => {
    // performance.now() è lo stesso orologio di requestAnimationFrame
    ignoraFino.current = performance.now() + millisecondi
  }, [])

  useEffect(() => {
    if (!analyser) return

    // Creati una volta sola e riutilizzati a ogni lettura: rifarli 60 volte
    // al secondo riempirebbe la memoria per niente.
    const rilevatore = PitchDetector.forFloat32Array(analyser.fftSize)
    rilevatore.minVolumeAbsolute = VOLUME_MINIMO // sotto, pitchy risponde 0 Hz e chiarezza 0
    const campioni = new Float32Array(analyser.fftSize)
    const correggiOttava = creaCorrettoreOttava()
    const stabilizza = creaStabilizzatore()
    const controllaFerma = creaControlloFerma()
    // Va letto dal dispositivo: con un valore sbagliato tutte le note sarebbero sbagliate
    const { sampleRate } = analyser.context
    let mostrata = NESSUNA_NOTA // la lettura che React sta mostrando ora
    let idFotogramma

    // requestAnimationFrame passa da solo l'ora del fotogramma, in millisecondi
    function leggi(ora) {
      if (ora < ignoraFino.current) {
        idFotogramma = requestAnimationFrame(leggi)
        return
      }

      analyser.getFloatTimeDomainData(campioni)
      const [frequenza, chiarezza] = rilevatore.findPitch(campioni, sampleRate)
      const siSente = letturaValida(frequenza, chiarezza, hzMinimi)
      const letta = correggiOttava(siSente ? frequenza : null, calcolaVolume(campioni), ora)
      const hz = stabilizza(letta, ora)
      // hz può essere una nota trattenuta sullo schermo: qui contano solo quelle che suonano davvero
      const ferma = controllaFerma(siSente ? hz : null, ora)

      // Leggiamo 60 volte al secondo, ma React ridisegna solo se cambia qualcosa di visibile
      if (cambiaAbbastanza(mostrata.hz, hz) || mostrata.ferma !== ferma) {
        mostrata = { hz, ferma }
        setLettura(mostrata)
      }
      idFotogramma = requestAnimationFrame(leggi)
    }

    idFotogramma = requestAnimationFrame(leggi)
    return () => {
      cancelAnimationFrame(idFotogramma)
      setLettura(NESSUNA_NOTA) // altrimenti dopo "Ferma" resterebbe l'ultima nota
    }
    // Cambiando strumento cambia il limite: si ricomincia da capo, senza letture ricordate
  }, [analyser, hzMinimi])

  return { ...lettura, ignoraPer }
}
