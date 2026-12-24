import { useEffect, useRef, useState } from 'react'
import { frequenza } from '../musica/note.js'
import { creaAnalyser } from './creaAnalyser.js'

/**
 * Sorgente di prova: produce un suono di frequenza nota al posto del microfono.
 * Se l'app mostra un'altra nota, l'errore è nei nostri calcoli e non nella chitarra.
 * Il suono non esce dalle casse.
 */
export function useGeneratore() {
  const [nota, setNota] = useState({ midi: 40, scarto: 0 }) // scarto in cent
  const [analyser, setAnalyser] = useState(null)
  const sessione = useRef(null) // { contesto, oscillatore } oppure null

  // Non è uno stato: si calcola dalla nota, quindi non può mai essere in disaccordo con essa
  const hz = frequenza(nota.midi) * 2 ** (nota.scarto / 1200)

  function avvia() {
    if (sessione.current) return

    const contesto = new AudioContext()
    const oscillatore = contesto.createOscillator()
    oscillatore.type = 'sawtooth' // "dente di sega": ricca di armoniche, come una corda
    oscillatore.frequency.value = hz

    const nodo = creaAnalyser(contesto)
    oscillatore.connect(nodo)
    oscillatore.start()

    sessione.current = { contesto, oscillatore }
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

  // Chiude tutto quando il componente sparisce
  useEffect(() => {
    return () => {
      sessione.current?.contesto.close()
      sessione.current = null
    }
  }, [])

  return { analyser, nota, hz, setNota, avvia, ferma }
}
