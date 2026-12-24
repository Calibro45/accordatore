// Quanti campioni guardiamo ogni volta: 4096 a 48000 Hz sono circa 85 millisecondi.
// Bastano per contenere più oscillazioni complete anche della corda più grave.
const DIMENSIONE_FINESTRA = 4096

// L'analyser conserva gli ultimi campioni ricevuti, pronti da leggere.
// Microfono e generatore usano questa stessa funzione, così si comportano allo stesso modo.
export function creaAnalyser(contesto) {
  const analyser = contesto.createAnalyser()
  analyser.fftSize = DIMENSIONE_FINESTRA
  return analyser
}
