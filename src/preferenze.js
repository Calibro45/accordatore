// Ricorda le scelte dell'utente anche dopo aver chiuso l'app.
// localStorage è un piccolo archivio del browser che conserva solo testo:
// JSON.stringify trasforma l'oggetto in testo, JSON.parse fa il contrario.

import { TRASPOSIZIONI } from './musica/accordature.js'
import { accordatureDi, STRUMENTI } from './musica/strumenti.js'

// L'archivio è in comune con gli altri siti sotto lo stesso indirizzo github.io:
// il prefisso evita di confondersi con i loro dati.
// Ha ancora il primo nome dell'app: cambiandolo si perderebbero le scelte già salvate.
const CHIAVE = 'accordatore.preferenze'

const PREDEFINITE = {
  strumento: 'chitarra',
  accordatura: 'standard',
  trasposizione: 0,
  suono: true,
}

// Un'accordatura vale solo se esiste ed è di quello strumento. Se no, si usa la predefinita.
function accordaturaValida(accordatura, strumento) {
  const esiste = accordatureDi(strumento.id).some(({ id }) => id === accordatura)
  return esiste ? accordatura : strumento.predefinita
}

export function leggiPreferenze() {
  try {
    const salvate = JSON.parse(localStorage.getItem(CHIAVE))

    // Il dato salvato potrebbe essere vecchio o rovinato: lo usiamo solo se esiste ancora
    // Chi usava l'app prima del basso non ha uno strumento salvato: vale la chitarra, la prima
    const strumento = STRUMENTI.find(({ id }) => id === salvate.strumento) ?? STRUMENTI[0]
    const trasposizioneValida = TRASPOSIZIONI.some(
      ({ semitoni }) => semitoni === salvate.trasposizione,
    )

    return {
      strumento: strumento.id,
      accordatura: accordaturaValida(salvate.accordatura, strumento),
      trasposizione: trasposizioneValida ? salvate.trasposizione : PREDEFINITE.trasposizione,
      suono: typeof salvate.suono === 'boolean' ? salvate.suono : PREDEFINITE.suono,
    }
  } catch {
    // Prima apertura (non c'è nulla di salvato), testo illeggibile o archivio bloccato
    return PREDEFINITE
  }
}

export function salvaPreferenze({ strumento, accordatura, trasposizione, suono }) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify({ strumento, accordatura, trasposizione, suono }))
  } catch {
    // Archivio pieno o bloccato: l'app funziona lo stesso, ma non ricorderà la scelta
  }
}

// Le preferenze dopo aver scelto un altro strumento. La cromatica resta, perché vale per tutti;
// le altre accordature non esistono sul nuovo strumento, quindi si torna alla predefinita.
export function cambiaStrumento(preferenze, idStrumento) {
  const strumento = STRUMENTI.find(({ id }) => id === idStrumento)
  return {
    ...preferenze,
    strumento: strumento.id,
    accordatura: accordaturaValida(preferenze.accordatura, strumento),
  }
}
