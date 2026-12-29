// Ricorda le scelte dell'utente anche dopo aver chiuso l'app.
// localStorage è un piccolo archivio del browser che conserva solo testo:
// JSON.stringify trasforma l'oggetto in testo, JSON.parse fa il contrario.

import { ACCORDATURE, TRASPOSIZIONI } from './musica/accordature.js'

// L'archivio è in comune con gli altri siti sotto lo stesso indirizzo github.io:
// il prefisso evita di confondersi con i loro dati.
// Ha ancora il primo nome dell'app: cambiandolo si perderebbero le scelte già salvate.
const CHIAVE = 'accordatore.preferenze'

const PREDEFINITE = { accordatura: 'standard', trasposizione: 0, suono: true }

export function leggiPreferenze() {
  try {
    const salvate = JSON.parse(localStorage.getItem(CHIAVE))

    // Il dato salvato potrebbe essere vecchio o rovinato: lo usiamo solo se esiste ancora
    const accordaturaValida = ACCORDATURE.some(({ id }) => id === salvate.accordatura)
    const trasposizioneValida = TRASPOSIZIONI.some(
      ({ semitoni }) => semitoni === salvate.trasposizione,
    )

    return {
      accordatura: accordaturaValida ? salvate.accordatura : PREDEFINITE.accordatura,
      trasposizione: trasposizioneValida ? salvate.trasposizione : PREDEFINITE.trasposizione,
      suono: typeof salvate.suono === 'boolean' ? salvate.suono : PREDEFINITE.suono,
    }
  } catch {
    // Prima apertura (non c'è nulla di salvato), testo illeggibile o archivio bloccato
    return PREDEFINITE
  }
}

export function salvaPreferenze({ accordatura, trasposizione, suono }) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify({ accordatura, trasposizione, suono }))
  } catch {
    // Archivio pieno o bloccato: l'app funziona lo stesso, ma non ricorderà la scelta
  }
}
