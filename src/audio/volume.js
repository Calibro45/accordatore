// Quanto è forte il suono: 0 è il silenzio, 1 il massimo.
//
// È il valore RMS: si elevano i campioni al quadrato, se ne fa la media, poi la radice.
// Il quadrato serve perché i campioni sono sia positivi sia negativi: la media semplice darebbe 0.
export function calcolaVolume(campioni) {
  const somma = campioni.reduce((totale, campione) => totale + campione ** 2, 0)
  return Math.sqrt(somma / campioni.length)
}
