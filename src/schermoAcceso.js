// Chiede al telefono di non spegnere lo schermo. Mentre si accorda nessuno lo tocca, e dopo poco
// si bloccherebbe: l'app andrebbe in pausa nel mezzo del lavoro.
//
// Restituisce la funzione che annulla la richiesta.
export function tieniSchermoAcceso(browser = navigator) {
  let blocco = null // ciò che il browser ci dà quando accetta: serve per annullare
  let annullata = false

  // "?." si ferma qui se il browser non ha questa funzione: lo schermo si spegnerà come sempre
  browser.wakeLock
    ?.request('screen')
    .then((ottenuto) => {
      // La risposta arriva dopo un attimo: se intanto si è premuto "Ferma", non serve più
      if (annullata) ottenuto.release()
      else blocco = ottenuto
    })
    // Il telefono può rifiutare, per esempio con poca batteria. Si accorda lo stesso, quindi
    // non c'è nulla da dire all'utente.
    .catch(() => {})

  return () => {
    annullata = true
    blocco?.release()
  }
}
