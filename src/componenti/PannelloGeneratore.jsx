import { nomeNota } from '../musica/note.js'

// Le sei corde standard, più la nota più grave prevista (A#1) e il LA a 440 Hz
const NOTE_DI_PROVA = [34, 40, 45, 50, 55, 59, 64, 69]

// Comandi del generatore di prova. App.jsx lo mostra solo in sviluppo.
function PannelloGeneratore({ generatore, disabilitato }) {
  const { analyser, nota, hz, setNota, avvia, ferma } = generatore

  return (
    <fieldset className="generatore" disabled={disabilitato}>
      <legend>Generatore di prova</legend>

      <label>
        Nota{' '}
        <select
          value={nota.midi}
          // Il valore di un <select> è sempre testo: Number lo riporta a numero.
          // "...nota" copia gli altri campi, perché lo stato non va mai modificato direttamente.
          onChange={(evento) => setNota({ ...nota, midi: Number(evento.target.value) })}
        >
          {NOTE_DI_PROVA.map((midi) => (
            <option key={midi} value={midi}>
              {nomeNota(midi)}
            </option>
          ))}
        </select>
      </label>

      <label>
        Scarto: {nota.scarto} cent{' '}
        <input
          type="range"
          min="-45"
          max="45"
          value={nota.scarto}
          onChange={(evento) => setNota({ ...nota, scarto: Number(evento.target.value) })}
        />
      </label>

      <p>{hz.toFixed(2)} Hz</p>
      <button type="button" onClick={analyser ? ferma : avvia}>
        {analyser ? 'Ferma generatore' : 'Avvia generatore'}
      </button>
    </fieldset>
  )
}

export default PannelloGeneratore
