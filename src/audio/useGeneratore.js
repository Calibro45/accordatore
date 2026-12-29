import { useEffect, useRef, useState } from 'react'
import { frequenza } from '../musica/note.js'
import { creaAnalyser } from './creaAnalyser.js'

// Silenzio tra una nota e l'altra, in secondi
const PAUSA = 0.2

/**
 * Sorgente di prova: produce un suono di frequenza nota al posto del microfono.
 * Se l'app mostra un'altra nota, l'errore è nei nostri calcoli e non nella chitarra.
 * Il suono non esce dalle casse.
 */
export function useGeneratore() {
  const [nota, setNota] = useState({ midi: 40, scarto: 0 }) // scarto in cent
  const [analyser, setAnalyser] = useState(null)
  const sessione = useRef(null) // { contesto, oscillatore, volume } oppure null

  // Non è uno stato: si calcola dalla nota, quindi non può mai essere in disaccordo con essa
  const hz = frequenza(nota.midi) * 2 ** (nota.scarto / 1200)

  function avvia() {
    if (sessione.current) return

    const contesto = new AudioContext()
    const oscillatore = contesto.createOscillator()
    oscillatore.type = 'sawtooth' // "dente di sega": ricca di armoniche, come una corda
    oscillatore.frequency.value = hz

    const volume = contesto.createGain() // moltiplica il suono: 0 è muto, 1 lo lascia com'è
    const nodo = creaAnalyser(contesto)
    oscillatore.connect(volume)
    volume.connect(nodo)
    oscillatore.start()

    sessione.current = { contesto, oscillatore, volume }
    setAnalyser(nodo)
  }

  function ferma() {
    sessione.current?.contesto.close()
    sessione.current = null
    setAnalyser(null)
  }

  // Se cambi nota mentre suona, aggiorna l'oscillatore già acceso
  useEffect(() => {
    if (sessione.current) sessione.current.oscillatore.frequency.value = hz
  }, [hz])

  // Una nota diversa è come un'altra corda pizzicata: serve un attimo di silenzio, altrimenti
  // un salto di ottava senza pennata verrebbe preso per un errore (vedi correttoreOttava.js)
  useEffect(() => {
    if (!sessione.current) return
    const { contesto, volume } = sessione.current
    volume.gain.setValueAtTime(0, contesto.currentTime)
    volume.gain.setValueAtTime(1, contesto.currentTime + PAUSA)
  }, [nota.midi])

  // Chiude tutto quando il componente sparisce
  useEffect(() => {
    return () => {
      sessione.current?.contesto.close()
      sessione.current = null
    }
  }, [])

  return { analyser, nota, hz, setNota, avvia, ferma }
}
