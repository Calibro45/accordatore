// PROVVISORIO: mostra cosa ha applicato davvero il dispositivo, per controllarlo
// anche su iPhone. Per toglierlo basta eliminare questo file e la sua riga in App.jsx.

function descrivi(valore) {
  if (valore === undefined) return 'non dichiarato'
  return valore ? 'attivo' : 'spento'
}

function Diagnosi({ dati }) {
  const { microfono, frequenza, opzioni } = dati

  return (
    <p className="diagnosi">
      Microfono: {microfono || 'senza nome'} · {frequenza} Hz
      <br />
      Eco: {descrivi(opzioni.echoCancellation)} · Rumore: {descrivi(opzioni.noiseSuppression)} ·
      Volume automatico: {descrivi(opzioni.autoGainControl)}
    </p>
  )
}

export default Diagnosi
