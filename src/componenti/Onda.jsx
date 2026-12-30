import { useEffect, useRef } from 'react'
import { calcolaVolume } from '../audio/volume.js'
import { eIntonata } from '../musica/corde.js'
import { altezzaOnda, ampiezzaOnda, avvicina } from './formaOnda.js'

// Parti dell'altezza della fascia, a partire dal centro. Insieme restano sotto la metà,
// così l'onda non esce mai dal bordo.
const CORSA = 0.36 // quanto sale o scende al massimo
const DONDOLIO = 0.1 // quanto si agita al massimo

const SPESSORE = 5 // in pixel
const PASSO = 4 // ogni quanti pixel si calcola un punto della linea
const ONDE_PER_PIXEL = 0.09
const VELOCITA = 0.02 // quanto avanza l'onda in un millisecondo

/**
 * L'onda che mostra quanto manca: sotto la linea tratteggiata la corda è calante, sopra è
 * crescente. L'altezza viene dai cent, il movimento dal volume. La fascia diventa verde da
 * index.css, con la classe "accordata".
 *
 * analyser:  quello in uso, oppure null se l'accordatore è fermo: si vede una linea dritta
 * scarto:    quanti cent mancano, oppure null se non c'è una nota chiara
 * accordata: true quando la corda è a posto e la nota è ferma
 */
function Onda({ analyser, scarto, accordata }) {
  const canvasRef = useRef(null)

  // L'animazione legge da qui i valori più recenti. Se li mettessimo tra le dipendenze del
  // secondo useEffect, ripartirebbe da capo a ogni cambio di cent e l'onda andrebbe a scatti.
  const lettura = useRef({ scarto, accordata })
  useEffect(() => {
    lettura.current = { scarto, accordata }
  }, [scarto, accordata])

  useEffect(() => {
    const canvas = canvasRef.current
    const penna = canvas.getContext('2d')
    // Il canvas non capisce var(--ambra): chiediamo al browser il valore scritto in index.css
    const stile = getComputedStyle(canvas)
    const colore = (nome) => stile.getPropertyValue(nome)
    const colori = {
      ambra: colore('--ambra'),
      onda: colore('--testo'),
      riposo: colore('--testo-tenue'),
      suVerde: colore('--sfondo'),
    }

    // "altezza" e "ampiezza" vanno da 0 a 1: vedi formaOnda.js
    function disegna({ altezza, ampiezza, fase }) {
      // Sugli schermi ad alta densità (iPhone) un pixel CSS vale più pixel reali:
      // senza questo calcolo la linea sarebbe sfocata.
      const densita = window.devicePixelRatio
      const larga = canvas.clientWidth
      const alta = canvas.clientHeight
      if (canvas.width !== Math.round(larga * densita)) canvas.width = Math.round(larga * densita)
      if (canvas.height !== Math.round(alta * densita)) canvas.height = Math.round(alta * densita)
      penna.setTransform(densita, 0, 0, densita, 0, 0) // da qui in poi si ragiona in pixel CSS
      penna.clearRect(0, 0, larga, alta)

      const { scarto: cent, accordata: verde } = lettura.current
      const siSente = analyser !== null && cent !== null
      const centro = alta / 2

      // Path2D conserva la linea: serve due volte, per riempire e per tracciare
      const linea = new Path2D()
      for (let x = 0; x <= larga + PASSO; x += PASSO) {
        // Ferma ai due bordi e libera al centro, come una corda vera
        const libera = Math.sin((Math.PI * Math.min(x, larga)) / larga)
        const dondolio = Math.sin(x * ONDE_PER_PIXEL + fase) * libera * ampiezza * DONDOLIO
        // Sul canvas la y cresce verso il basso, per questo il segno meno
        linea.lineTo(x, centro - (altezza * CORSA + dondolio) * alta)
      }

      if (siSente && !verde) {
        if (!eIntonata(cent)) {
          // La stessa linea, chiusa sul centro: l'ambra è lo spazio che manca
          const area = new Path2D(linea)
          area.lineTo(larga + PASSO, centro)
          area.lineTo(0, centro)
          penna.fillStyle = colori.ambra
          penna.fill(area)
        }

        // La nota giusta: puntini tondi, fatti con trattini cortissimi
        penna.setLineDash([0.1, 9])
        penna.lineCap = 'round'
        penna.lineWidth = 3
        penna.strokeStyle = colori.onda
        penna.beginPath()
        penna.moveTo(4, centro)
        penna.lineTo(larga, centro)
        penna.stroke()
        penna.setLineDash([]) // torna alla linea continua
      }

      penna.lineWidth = siSente ? SPESSORE : SPESSORE / 2
      penna.lineJoin = 'round'
      penna.strokeStyle = colori.riposo
      if (siSente) penna.strokeStyle = verde ? colori.suVerde : colori.onda
      penna.stroke(linea)
    }

    const forma = { altezza: 0, ampiezza: 0, fase: 0 }
    disegna(forma)
    if (!analyser) return // da fermo non c'è niente da animare

    // Chi ha attivato "Riduci movimento" sul telefono vede l'onda salire e scendere, non ondeggiare
    const pocoMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Creato una volta sola e riempito di nuovo a ogni fotogramma, per non sprecare memoria
    const campioni = new Float32Array(analyser.fftSize)
    let precedente = performance.now()
    let idFotogramma

    function anima(ora) {
      // Mai negativo: il primo fotogramma può avere un'ora appena precedente a quella letta sopra
      const passati = Math.max(ora - precedente, 0)
      precedente = ora

      analyser.getFloatTimeDomainData(campioni)
      const { scarto: cent } = lettura.current
      forma.altezza = avvicina(forma.altezza, cent === null ? 0 : altezzaOnda(cent), passati)
      forma.ampiezza = avvicina(forma.ampiezza, ampiezzaOnda(calcolaVolume(campioni)), passati)
      if (!pocoMovimento) forma.fase += passati * VELOCITA
      disegna(forma)

      // Disegniamo sul canvas senza useState, così React non deve rifare il componente ogni volta
      idFotogramma = requestAnimationFrame(anima)
    }

    idFotogramma = requestAnimationFrame(anima)
    // Pulizia: senza questa riga il ciclo continuerebbe anche dopo "Ferma"
    return () => cancelAnimationFrame(idFotogramma)
  }, [analyser])

  // aria-hidden: chi usa un lettore di schermo ha già "Tendi", "Allenta" e i cent in Lettura.jsx
  return (
    <canvas ref={canvasRef} className={accordata ? 'onda accordata' : 'onda'} aria-hidden="true" />
  )
}

export default Onda
