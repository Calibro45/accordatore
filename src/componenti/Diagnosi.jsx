import { useEffect, useState } from 'react'
import { calcolaVolume } from '../audio/volume.js'

// PROVVISORIO, visibile solo con ?diagnosi in fondo all'indirizzo: mostra cosa ha applicato davvero il dispositivo e il volume che sente, per
// controllarli anche su iPhone. Per toglierlo basta eliminare questo file e la sua riga in App.jsx.

function descrivi(valore) {
  if (valore === undefined) return 'non dichiarato'
  return valore ? 'attivo' : 'spento'
}

function Diagnosi({ dati, analyser }) {
  const { microfono, frequenza, opzioni } = dati
  const [volume, setVolume] = useState(0)

  useEffect(() => {
    const campioni = new Float32Array(analyser.fftSize)
    // Tre volte al secondo: più spesso il numero non si riuscirebbe a leggere
    const id = setInterval(() => {
      analyser.getFloatTimeDomainData(campioni)
      setVolume(calcolaVolume(campioni))
    }, 333)
    return () => clearInterval(id)
  }, [analyser])

  return (
    <p className="diagnosi">
      Microfono: {microfono || 'senza nome'} · {frequenza} Hz
      <br />
      Eco: {descrivi(opzioni.echoCancellation)} · Rumore: {descrivi(opzioni.noiseSuppression)} ·
      Volume automatico: {descrivi(opzioni.autoGainControl)}
      <br />
      Volume: {volume.toFixed(5)}
    </p>
  )
}

export default Diagnosi
