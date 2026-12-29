// Accende e spegne il segnale acustico.
// Come il selettore dell'accordatura, non conserva la scelta: la riceve e avvisa quando cambia.
function CasellaSuono({ acceso, onCambia }) {
  return (
    <label className="suono">
      {/* Una casella usa "checked", non "value": è accesa o spenta */}
      <input
        type="checkbox"
        checked={acceso}
        onChange={(evento) => onCambia(evento.target.checked)}
      />
      Suono quando la corda è intonata
    </label>
  )
}

export default CasellaSuono
