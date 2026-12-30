// Gli strumenti che si possono accordare, e quali accordature ha ognuno.

import { ACCORDATURE } from './accordature.js'

// id:          il nome salvato nelle preferenze e scritto nel campo "strumento" delle accordature
// nome:        il testo mostrato nel menu
// predefinita: l'id dell'accordatura da cui si parte scegliendo questo strumento
export const STRUMENTI = [
  { id: 'chitarra', nome: 'Chitarra', predefinita: 'standard' },
  { id: 'basso', nome: 'Basso', predefinita: 'bassoStandard' },
]

// Le accordature da mostrare per uno strumento: le sue, più quelle che valgono per tutti.
export function accordatureDi(strumento) {
  return ACCORDATURE.filter((una) => una.strumento === strumento || una.strumento === 'tutti')
}
