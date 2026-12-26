import { PitchDetector } from 'pitchy'
import { useEffect, useState } from 'react'
import { cambiaAbbastanza, letturaValida, VOLUME_MINIMO } from './filtro.js'
import { creaStabilizzatore } from './stabilizzatore.js'

/**
 * Legge di continuo un AnalyserNode e restituisce la frequenza della nota in Hz,
 * già stabilizzata, oppure null se non c'è una nota riconoscibile.
 */
export function usePitch(analyser) {
  const [hz, setHz] = useState(null)

  useEffect(() => {
    if (!analyser) return

    // Creati una volta sola e riutilizzati a ogni lettura: rifarli 60 volte
    // al secondo riempirebbe la memoria per niente.
    const rilevatore = PitchDetector.forFloat32Array(analyser.fftSize)
    rilevatore.minVolumeAbsolute = VOLUME_MINIMO // sotto, pitchy risponde 0 Hz e chiarezza 0
    const campioni = new Float32Array(analyser.fftSize)
    const stabilizza = creaStabilizzatore()
    // Va letto dal dispositivo: con un valore sbagliato tutte le note sarebbero sbagliate
    const { sampleRate } = analyser.context
    let mostrata = null // la frequenza che React sta mostrando ora
    let idFotogramma

    // requestAnimationFrame passa da solo l'ora del fotogramma, in millisecondi
    function leggi(ora) {
      analyser.getFloatTimeDomainData(campioni)
      const [frequenza, chiarezza] = rilevatore.findPitch(campioni, sampleRate)
      const stabile = stabilizza(letturaValida(frequenza, chiarezza) ? frequenza : null, ora)

      // Leggiamo 60 volte al secondo, ma React ridisegna solo se cambia qualcosa di visibile
      if (cambiaAbbastanza(mostrata, stabile)) {
        mostrata = stabile
        setHz(stabile)
      }
      idFotogramma = requestAnimationFrame(leggi)
    }

    idFotogramma = requestAnimationFrame(leggi)
    return () => {
      cancelAnimationFrame(idFotogramma)
      setHz(null) // altrimenti dopo "Ferma" resterebbe l'ultima nota
    }
  }, [analyser])

  return hz
}
