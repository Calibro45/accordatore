// Gli strumenti che si possono accordare, e quali accordature ha ognuno.

import { ACCORDATURE } from './accordature.js'

// id:          il nome salvato nelle preferenze e scritto nel campo "strumento" delle accordature
// nome:        il testo mostrato nel menu
// predefinita: l'id dell'accordatura da cui si parte scegliendo questo strumento
// hzMinimi:    le frequenze più basse di così si scartano. Deve stare un po' sotto la nota più
//              grave dello strumento, ma non troppo: a volte il rilevatore sbaglia e legge una
//              nota un'ottava sotto, e questo limite ferma l'errore sulle corde gravi.
//              Chitarra: la più grave è A#1 (58,3 Hz), cioè Drop C un tono sotto.
//              Basso: è C1 (32,7 Hz), cioè Drop D un tono sotto. Il limite lascia passare anche
//              il SI grave (30,9 Hz) dei bassi a 5 corde, che si può accordare in cromatica.
// sogliaPicco: da 0 a 1. Il rilevatore cerca ogni quanto l'onda si ripete e sceglie il primo
//              risultato che vale almeno questa parte del migliore. Più è bassa, più rischia di
//              leggere un'ottava sopra; più è alta, più rischia di leggerla sotto.
//              Basso: più alta, perché un microfono piccolo sente poco le note gravi e l'ottava
//              sopra può arrivare a 0,92.
//              Chitarra: con 0,95 a volte legge un LA un'ottava sotto.
export const STRUMENTI = [
  {
    id: 'chitarra',
    nome: 'Chitarra',
    predefinita: 'standard',
    hzMinimi: 50,
    sogliaPicco: 0.9,
  },
  {
    id: 'basso',
    nome: 'Basso',
    predefinita: 'bassoStandard',
    hzMinimi: 28,
    sogliaPicco: 0.95,
  },
]

// Le accordature da mostrare per uno strumento: le sue, più quelle che valgono per tutti.
export function accordatureDi(strumento) {
  return ACCORDATURE.filter((una) => una.strumento === strumento || una.strumento === 'tutti')
}
