import { indicazione } from '../musica/corde.js'
import { nomeNota, notaVicina } from '../musica/note.js'

function conSegno(scarto) {
  return scarto > 0 ? `+${scarto}` : `${scarto}` // il meno c'è già nei numeri negativi
}

// Mostra la nota da raggiungere e come arrivarci.
//
// hz:        la frequenza che si sente, oppure null se non c'è una nota chiara
// obiettivo: il numero MIDI della corda da accordare, oppure null se non si sa ancora quale sia
// scarto:    quanti cent mancano (interi), oppure null se non c'è una nota chiara
// accordata: true quando la corda è a posto e la nota è ferma
function Lettura({ hz, obiettivo, scarto, accordata }) {
  // In automatico, senza suono, non c'è nessuna corda da mostrare
  const nome = obiettivo === null ? '–' : nomeNota(obiettivo)

  if (hz === null) {
    return (
      <div className="lettura">
        <p className="nota">{nome}</p>
        <p>Suona la corda</p>
        {/* Spazio vuoto al posto della nota sentita, così la pagina non salta */}
        <p className="sentita">&nbsp;</p>
      </div>
    )
  }

  return (
    <div className={accordata ? 'lettura accordata' : 'lettura'}>
      <p className="nota">{nome}</p>
      <p>
        {/* Il segno di spunta serve a chi non distingue bene il verde */}
        {accordata && '✓ '}
        {indicazione(scarto)} · {conSegno(scarto)} cent
      </p>
      <p className="sentita">
        senti {nomeNota(notaVicina(hz))} · {hz.toFixed(1)} Hz
      </p>
    </div>
  )
}

export default Lettura
