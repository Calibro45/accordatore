import { PitchDetector } from 'pitchy'
import { useEffect, useState } from 'react'
import { creaCorrettoreOttava } from './correttoreOttava.js'
import { cambiaAbbastanza, letturaValida, VOLUME_MINIMO } from './filtro.js'
import { creaControlloFerma } from './notaFerma.js'
import { creaStabilizzatore } from './stabilizzatore.js'
import { calcolaVolume } from './volume.js'

// Fuori dal componente, così è sempre lo stesso oggetto
const NESSUNA_NOTA = { hz: null, ferma: false }

/**
 * Legge di continuo un AnalyserNode e restituisce { hz, ferma }:
 *
 * hz:    la frequenza della nota, già stabilizzata, oppure null se non c'è una nota riconoscibile
 * ferma: true se la nota si è assestata, false se si sta ancora muovendo
 */
export function usePitch(analyser) {
  const [lettura, setLettura] = useState(NESSUNA_NOTA)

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
      analyser.getFloatTimeDomainData(campioni)
      const [frequenza, chiarezza] = rilevatore.findPitch(campioni, sampleRate)
      const siSente = letturaValida(frequenza, chiarezza)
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
  }, [analyser])

  return lettura
}
