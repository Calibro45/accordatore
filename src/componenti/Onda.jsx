import { useEffect, useRef } from 'react'

const COLORE = '#5fd38d'

// Senza controllo automatico del volume il segnale è debole: lo ingrandiamo
// solo nel disegno, i campioni restano quelli originali.
const INGRANDIMENTO = 20

// Disegna la forma d'onda che arriva da un AnalyserNode.
// Non sa se il suono viene dal microfono o da un'altra sorgente.
function Onda({ analyser }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const penna = canvas.getContext('2d')
    // Creato una volta sola e riempito di nuovo a ogni fotogramma, per non sprecare memoria
    const campioni = new Float32Array(analyser.fftSize)
    let idFotogramma

    function disegna() {
      analyser.getFloatTimeDomainData(campioni) // valori tra -1 e +1

      // Sugli schermi ad alta densità (iPhone) un pixel CSS vale più pixel reali:
      // senza questo calcolo la linea sarebbe sfocata.
      const larghezza = Math.round(canvas.clientWidth * window.devicePixelRatio)
      const altezza = Math.round(canvas.clientHeight * window.devicePixelRatio)
      if (canvas.width !== larghezza || canvas.height !== altezza) {
        canvas.width = larghezza
        canvas.height = altezza
      }

      penna.clearRect(0, 0, larghezza, altezza)
      penna.strokeStyle = COLORE
      penna.lineWidth = 2 * window.devicePixelRatio
      penna.beginPath()
      campioni.forEach((valore, i) => {
        const x = (i / (campioni.length - 1)) * larghezza
        // Sul canvas la y cresce verso il basso, per questo il segno meno
        const y = altezza / 2 - valore * INGRANDIMENTO * (altezza / 2)
        penna.lineTo(x, y)
      })
      penna.stroke()

      // Chiede al browser di richiamarci al prossimo fotogramma (circa 60 volte al secondo).
      // Disegniamo sul canvas senza useState, così React non deve rifare il componente ogni volta.
      idFotogramma = requestAnimationFrame(disegna)
    }

    disegna()
    // Pulizia: senza questa riga il ciclo continuerebbe anche dopo "Ferma"
    return () => cancelAnimationFrame(idFotogramma)
  }, [analyser])

  return <canvas ref={canvasRef} className="onda" role="img" aria-label="Forma d’onda del suono" />
}

export default Onda
