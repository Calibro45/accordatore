// Decide se una lettura è una nota vera o solo rumore.

// La chiarezza va da 0 a 1 e dice quanto l'onda si ripete uguale a se stessa:
// una corda che suona è vicina a 1, un fruscio è molto più in basso.
const CHIAREZZA_MINIMA = 0.9

// La nota più grave che ci serve è A#1 (58,3 Hz): partiamo un po' sotto.
const HZ_MINIMI = 50
const HZ_MASSIMI = 1000

export function letturaValida(hz, chiarezza) {
  return chiarezza >= CHIAREZZA_MINIMA && hz >= HZ_MINIMI && hz <= HZ_MASSIMI
}
