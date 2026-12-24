import { PitchDetector } from 'pitchy'
import { useEffect, useState } from 'react'
import { letturaValida } from './filtro.js'

/**
 * Legge di continuo un AnalyserNode e restituisce la frequenza della nota in Hz,
 * oppure null se non c'è una nota riconoscibile.
 */
export function usePitch(analyser) {
  const [hz, setHz] = useState(null)

  useEffect(() => {
    if (!analyser) return

    // Creati una volta sola e riutilizzati a ogni lettura: rifarli 60 volte
    // al secondo riempirebbe la memoria per niente.
    const rilevatore = PitchDetector.forFloat32Array(analyser.fftSize)
    const campioni = new Float32Array(analyser.fftSize)
    // Va letto dal dispositivo: con un valore sbagliato tutte le note sarebbero sbagliate
    const { sampleRate } = analyser.context
    let idFotogramma

    function leggi() {
      analyser.getFloatTimeDomainData(campioni)
      const [frequenza, chiarezza] = rilevatore.findPitch(campioni, sampleRate)

      // Qui React ridisegna fino a 60 volte al secondo. Per ora va bene, perché
      // l'interfaccia è piccola, ma è un punto da migliorare.
      setHz(letturaValida(frequenza, chiarezza) ? frequenza : null)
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
