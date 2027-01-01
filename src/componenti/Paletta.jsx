import { nomeNota } from '../musica/note.js'
import { ALTEZZA, DISEGNI, LARGHEZZA } from './disegniPaletta.js'

const RAGGIO_PIOLO = 14
// Dove finisce il gambo della chiavetta, vicino al bordo del foglio
const FINE_GAMBO = { sinistra: 80, destra: LARGHEZZA - 80 }

// La paletta dello strumento. Le chiavette sono i pulsanti delle corde.
//
// strumento: l'id di uno strumento di strumenti.js: decide quale disegno usare
// note:      i numeri MIDI delle corde. Vuoto in cromatica: le chiavette restano spente.
// scelta:    posizione della corda scelta a mano, oppure null se siamo in automatico
// attuale:   posizione della corda che si sta accordando, oppure null se non c'è suono
// accordata: true quando quella corda è a posto e la nota è ferma
// suonata:   posizione della corda che sta suonando, oppure null se nessuna corda sta suonando
// onTocca:   riceve la posizione della corda toccata. Cosa farne lo decide App.jsx.
function Paletta({ strumento, note, scelta, attuale, accordata, suonata, onTocca }) {
  const { legno, scritta, corde } = DISEGNI[strumento]

  // La stessa classe va sulla corda e sulla sua chiavetta, così cambiano colore insieme
  function classe(posizione) {
    if (posizione === suonata) return 'suonata'
    if (posizione !== attuale) return ''
    return accordata ? 'accordata' : 'attuale'
  }

  return (
    <div className="paletta" role="group" aria-label="Corde">
      {/* viewBox dice quanto è grande il foglio su cui si disegna. La grandezza vera la decide
          index.css: il browser fa la proporzione, e le linee restano nitide.
          In un SVG chi viene dopo copre chi viene prima. */}
      <svg viewBox={`0 0 ${LARGHEZZA} ${ALTEZZA}`} aria-hidden="true">
        <defs>
          <linearGradient id="venatura">
            <stop offset="0" className="legno-chiaro" />
            <stop offset="1" className="legno-scuro" />
          </linearGradient>
        </defs>

        {/* La posizione va bene come key perché le corde non cambiano mai ordine */}
        {corde.map(({ x, y, lato }, posizione) => (
          <path key={posizione} className="gambo" d={`M${FINE_GAMBO[lato]} ${y} H${x}`} />
        ))}

        <path className="legno" d={legno} fill="url(#venatura)" />
        <text
          className="scritta"
          transform={`translate(${scritta.x} ${scritta.y}) rotate(${scritta.gradi})`}
        >
          TuneIQ
        </text>

        {corde.map(({ capotasto, x, y, lato, spessore }, posizione) => {
          // La corda tocca il piolo di fianco, dalla parte interna della paletta
          const arrivo = lato === 'sinistra' ? x + RAGGIO_PIOLO / 2 : x - RAGGIO_PIOLO / 2
          return (
            <path
              key={posizione}
              className={`corda ${classe(posizione)}`}
              d={`M${capotasto} ${ALTEZZA} V350 L${arrivo} ${y}`}
              strokeWidth={spessore}
            />
          )
        })}

        {corde.map(({ x, y }, posizione) => (
          // <g> è un gruppo: spostandolo si spostano insieme tutti i pezzi del piolo
          <g key={posizione} transform={`translate(${x} ${y})`}>
            <circle className="piolo" r={RAGGIO_PIOLO} />
            <circle className="piolo-centro" r="9" />
            <path className="piolo-taglio" d="M-5 0 H5" />
          </g>
        ))}

        <rect className="capotasto" x="153" y="346" width="96" height="9" rx="2" />
      </svg>

      {corde.map(({ y, lato }, posizione) => {
        // In percentuale, così ogni chiavetta segue il disegno quando cambia grandezza
        const style = { top: `${(y / ALTEZZA) * 100}%` }

        // In cromatica non ci sono corde da scegliere: resta solo la forma
        if (note.length === 0) {
          return <span key={posizione} className={`chiavetta ${lato}`} style={style} />
        }

        const nome = nomeNota(note[posizione])
        return (
          <button
            key={posizione}
            type="button"
            className={`chiavetta ${lato} ${classe(posizione)}`}
            style={style}
            // La prima nota della lista è la corda più grave: la 6ª sulla chitarra, la 4ª sul basso
            aria-label={`${note.length - posizione}ª corda, ${nome}`}
            aria-pressed={posizione === scelta}
            onClick={() => onTocca(posizione)}
          >
            {nome}
          </button>
        )
      })}
    </div>
  )
}

export default Paletta
