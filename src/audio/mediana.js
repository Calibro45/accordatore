// La mediana è il valore che sta al centro dopo aver messo i numeri in ordine.
// Un valore sballato finisce a un estremo della lista e non conta nulla,
// mentre nella media sposterebbe il risultato.

export function mediana(valori) {
  // sort() modifica l'array su cui lavora: con [...valori] ordiniamo una copia.
  // Senza (a, b) => a - b ordinerebbe i numeri come testo, mettendo 110 prima di 82.
  const ordinati = [...valori].sort((a, b) => a - b)

  // Con un numero pari di valori i centrali sono due. Di solito se ne fa la media, ma tra
  // 82 e 164 Hz darebbe 123, una nota mai suonata: prendiamo il più basso dei due.
  return ordinati[Math.floor((ordinati.length - 1) / 2)]
}
