// Le soglie: quali letture sono una nota vera e quali cambiamenti vale la pena mostrare.

import { cent } from '../musica/note.js'

// La chiarezza va da 0 a 1 e dice quanto l'onda si ripete uguale a se stessa:
// una corda che suona è vicina a 1, un fruscio è molto più in basso.
const CHIAREZZA_MINIMA = 0.9

// Il limite minimo invece dipende dallo strumento: vedi hzMinimi in strumenti.js
export const HZ_MASSIMI = 1000

// Sotto questo volume è rumore di fondo. È un valore RMS, cioè la forza media del suono
// nella finestra che stiamo guardando: 0 è il silenzio, 1 il massimo.
// Misurato su iPhone: il silenzio arriva a 0,00011, una corda che si spegne passa da 0,0003.
export const VOLUME_MINIMO = 0.00015

// Sullo schermo i cent sono numeri interi: spostamenti più piccoli non si vedrebbero
const CENT_VISIBILI = 0.5

export function letturaValida(hz, chiarezza, hzMinimi) {
  return chiarezza >= CHIAREZZA_MINIMA && hz >= hzMinimi && hz <= HZ_MASSIMI
}

// Dice se passare da una frequenza all'altra cambia qualcosa per chi guarda.
// Le frequenze possono essere null, quando non c'è una nota.
export function cambiaAbbastanza(prima, dopo) {
  if (prima === null || dopo === null) return prima !== dopo
  return Math.abs(cent(dopo, prima)) >= CENT_VISIBILI
}
