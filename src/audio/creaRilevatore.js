// Prepara pitchy, la libreria che ricava la frequenza dai campioni audio.

import { PitchDetector } from 'pitchy'
import { VOLUME_MINIMO } from './filtro.js'

// dimensione:  quanti campioni riceve ogni volta
// sogliaPicco: vedi strumenti.js
export function creaRilevatore(dimensione, sogliaPicco) {
  const rilevatore = PitchDetector.forFloat32Array(dimensione)
  rilevatore.minVolumeAbsolute = VOLUME_MINIMO // sotto, pitchy risponde 0 Hz e chiarezza 0
  rilevatore.clarityThreshold = sogliaPicco
  return rilevatore
}
