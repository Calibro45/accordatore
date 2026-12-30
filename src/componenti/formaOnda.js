// I calcoli dell'onda: quanto è lontana dalla linea e quanto si agita.
// Solo funzioni pure, così si testano senza disegnare nulla. Il disegno è in Onda.jsx.

import { VOLUME_MINIMO } from '../audio/filtro.js'

// Oltre questo scarto l'onda resta ferma al bordo della fascia
const CENT_MASSIMI = 50

// Un esponente minore di 1 ingrandisce gli scarti piccoli: a 5 cent l'onda si sposterebbe
// solo di un decimo della corsa, e da lontano non si vedrebbe. Così si sposta di un quarto.
const ESPONENTE = 0.62

// Il volume di una pennata decisa. Misurato su iPhone: da 0,003 a 0,005.
const VOLUME_FORTE = 0.005

// In quanti millisecondi l'onda fa circa due terzi della strada verso la nuova altezza
const TEMPO_ONDA = 80

// Tiene un numero tra 0 e 1
function limita(numero) {
  return Math.min(Math.max(numero, 0), 1)
}

// Da scarto in cent a posizione: 0 è sulla linea, 1 tutta in alto, -1 tutta in basso.
export function altezzaOnda(scarto) {
  const distanza = limita(Math.abs(scarto) / CENT_MASSIMI)
  // Math.sign rimette il segno, tolto da Math.abs: calante sotto, crescente sopra
  return Math.sign(scarto) * distanza ** ESPONENTE
}

// Da volume a movimento: 0 è una linea dritta, 1 il massimo.
export function ampiezzaOnda(volume) {
  // Il logaritmo serve perché l'orecchio sente i rapporti: passare da 0,0003 a 0,0006 si nota
  // quanto passare da 0,003 a 0,006. Senza, l'onda si fermerebbe mentre la corda suona ancora.
  return limita(Math.log(volume / VOLUME_MINIMO) / Math.log(VOLUME_FORTE / VOLUME_MINIMO))
}

// Avvicina un valore al suo obiettivo, un pezzetto per fotogramma: all'inizio veloce, poi
// sempre più piano. Dipende dai millisecondi passati e non dal numero di fotogrammi, quindi
// va alla stessa velocità su uno schermo a 60 o a 120 Hz.
export function avvicina(attuale, obiettivo, millisecondi) {
  return obiettivo + (attuale - obiettivo) * Math.exp(-millisecondi / TEMPO_ONDA)
}
