// Solo dati: come è fatta la paletta di ogni strumento. La disegna Paletta.jsx.
//
// Le misure sono coordinate su un foglio largo 402 e alto 404: (0, 0) è l'angolo in alto a
// sinistra, x cresce verso destra e y verso il basso. Non sono pixel: il foglio si ingrandisce
// e si rimpicciolisce tutto insieme.

export const LARGHEZZA = 402
export const ALTEZZA = 404

// Le chiavi ("chitarra") sono gli id di strumenti.js.
//
// legno:     il contorno. M = parti da qui, L e V = linea, C = curva, Z = chiudi la forma
// scritta:   dove sta il nome dell'app. "gradi" la ruota.
// corde:     una riga per corda, dalla più grave alla più acuta, come le note delle accordature
//   capotasto: la x dove la corda attraversa il capotasto (la barretta chiara)
//   x, y:      il centro del piolo su cui si avvolge
//   lato:      da che parte sta la chiavetta, 'sinistra' o 'destra'
//   spessore:  della linea. Le corde gravi sono più grosse.
//
// Il commento qui sotto dice a Prettier di lasciare ogni corda su una riga sola.
// prettier-ignore
export const DISEGNI = {
  chitarra: {
    legno: 'M153 404 V352 C153 324 128 318 121 292 L104 86 C102 60 116 50 140 47 C168 43 184 30 201 30 C218 30 234 43 262 47 C286 50 300 60 298 86 L281 292 C274 318 249 324 249 352 V404 Z',
    scritta: { x: 201, y: 84, gradi: 0 },
    corde: [
      { capotasto: 163, x: 139, y: 262, lato: 'sinistra', spessore: 3.6 },
      { capotasto: 178, x: 134, y: 182, lato: 'sinistra', spessore: 3.1 },
      { capotasto: 193, x: 130, y: 102, lato: 'sinistra', spessore: 2.6 },
      { capotasto: 209, x: 272, y: 102, lato: 'destra', spessore: 2.1 },
      { capotasto: 224, x: 268, y: 182, lato: 'destra', spessore: 1.7 },
      { capotasto: 239, x: 263, y: 262, lato: 'destra', spessore: 1.4 },
    ],
  },
  basso: {
    legno: 'M153 404 V358 C153 336 128 338 122 314 L112 58 C111 28 136 12 170 12 C216 12 262 26 268 62 C272 90 256 108 256 140 L252 330 C251 340 249 348 249 360 V404 Z',
    scritta: { x: 224, y: 118, gradi: -90 },
    corde: [
      { capotasto: 166, x: 150, y: 290, lato: 'sinistra', spessore: 4.8 },
      { capotasto: 189, x: 150, y: 215, lato: 'sinistra', spessore: 4.3 },
      { capotasto: 212, x: 150, y: 140, lato: 'sinistra', spessore: 3.8 },
      { capotasto: 236, x: 150, y:  65, lato: 'sinistra', spessore: 3.3 },
    ],
  },
}
