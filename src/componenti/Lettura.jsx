import { descriviNota } from '../musica/note.js'

function conSegno(scarto) {
  const intero = Math.round(scarto)
  return intero > 0 ? `+${intero}` : `${intero}` // il meno c'è già nei numeri negativi
}

// Mostra la nota riconosciuta. hz è null quando non c'è una nota chiara.
function Lettura({ hz }) {
  if (hz === null) {
    return (
      <div className="lettura">
        <p className="nota">–</p>
        <p>Suona una corda</p>
      </div>
    )
  }

  const { nome, scarto } = descriviNota(hz)

  return (
    <div className="lettura">
      <p className="nota">{nome}</p>
      <p>
        {hz.toFixed(1)} Hz · {conSegno(scarto)} cent
      </p>
    </div>
  )
}

export default Lettura
