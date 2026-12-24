import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Punto di partenza: collega React al <div id="root"> di index.html.
//
// StrictMode agisce solo in sviluppo: monta ogni componente due volte di proposito,
// per far emergere subito le risorse non rilasciate. Ci servirà con il microfono.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
