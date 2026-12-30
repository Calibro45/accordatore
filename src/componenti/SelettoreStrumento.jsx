import { STRUMENTI } from '../musica/strumenti.js'

// Il menu dello strumento: chitarra o basso.
// Non conserva la scelta: la riceve da App.jsx e avvisa con onCambia quando cambia.
function SelettoreStrumento({ strumento, onCambia }) {
  return (
    <label className="menu">
      {/* Il nome del menu non si vede, per risparmiare spazio, ma i lettori di schermo lo leggono */}
      <span className="nascosto">Strumento</span>
      <select value={strumento} onChange={(evento) => onCambia(evento.target.value)}>
        {STRUMENTI.map(({ id, nome }) => (
          <option key={id} value={id}>
            {nome}
          </option>
        ))}
      </select>
    </label>
  )
}

export default SelettoreStrumento
