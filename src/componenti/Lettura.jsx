import { eIntonata, indicazione } from '../musica/corde.js'
import { nomeNota, notaVicina, scomponiNota } from '../musica/note.js'

// In automatico, senza suono, non c'è nessuna corda da mostrare
const NESSUNA_NOTA = { lettera: '–', diesis: '', ottava: '' }

function conSegno(scarto) {
  if (scarto > 0) return `+${scarto}`
  // Il segno meno vero (−) è largo come il più: il trattino della tastiera è più corto
  return scarto < 0 ? `−${-scarto}` : '0'
}

// Il colore della lettura lo decide index.css, in base a questa classe
function classeLettura(scarto, accordata) {
  if (accordata) return 'lettura accordata'
  if (scarto !== null && !eIntonata(scarto)) return 'lettura scordata'
  return 'lettura'
}

// Mostra la nota da raggiungere, in grande, e di fianco come arrivarci.
//
// hz:        la frequenza che si sente, oppure null se non c'è una nota chiara
// obiettivo: il numero MIDI della corda da accordare, oppure null se non si sa ancora quale sia
// scarto:    quanti cent mancano (interi), oppure null se non c'è una nota chiara
// accordata: true quando la corda è a posto e la nota è ferma
// invito:    cosa deve fare l'utente quando non c'è una nota da mostrare
function Lettura({ hz, obiettivo, scarto, accordata, invito }) {
  const { lettera, diesis, ottava } = obiettivo === null ? NESSUNA_NOTA : scomponiNota(obiettivo)

  return (
    <div className={classeLettura(scarto, accordata)}>
      <p className="nota">
        <span>{lettera}</span>
        {/* In colonna, più piccoli: il diesis in alto e l'ottava in basso */}
        <span className="dettagli">
          <span>{diesis}</span>
          <span>{ottava}</span>
        </span>
      </p>

      {hz === null ? (
        <p className="azione">{invito}</p>
      ) : (
        <div>
          <p className="azione">
            {/* Il segno di spunta serve a chi non distingue bene il verde */}
            {accordata && '✓ '}
            {indicazione(scarto)}
          </p>
          <p className="scarto">{conSegno(scarto)} cent</p>
          <p className="sentita">
            senti {nomeNota(notaVicina(hz))} · {hz.toFixed(1).replace('.', ',')} Hz
          </p>
        </div>
      )}
    </div>
  )
}

export default Lettura
