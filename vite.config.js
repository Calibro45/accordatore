import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { manifest } from './manifest.js'
import { regoleDiSicurezza } from './sicurezza.js'

// Configurazione di Vite, lo strumento che avvia il server di sviluppo e crea la build.
// Anche Vitest legge questo file, quindi non serve una configurazione separata per i test.
export default defineConfig({
  // GitHub Pages pubblica il sito in una sottocartella: calibro45.github.io/tuneiq/
  // Deve coincidere con il nome del repository, altrimenti la pagina resta bianca.
  base: '/tuneiq/',

  plugins: [
    // Insegna a Vite a capire il JSX e aggiorna la pagina quando salvi un file
    react(),

    // Vieta alla pagina di contattare altri siti
    regoleDiSicurezza(),

    // Rende l'app installabile e utilizzabile senza rete. Nella build aggiunge il manifest e un
    // service worker: un programma che conserva i file dell'app sul telefono e, da lì in poi,
    // li fornisce lui al posto di internet. In sviluppo non c'è, altrimenti vedresti file vecchi.
    VitePWA({
      manifest,

      // Una versione nuova si scarica da sola, ma entra in uso solo quando l'app viene chiusa e
      // riaperta. Con 'autoUpdate' la pagina si ricaricherebbe da sola, magari mentre si accorda.
      registerType: 'prompt',

      workbox: {
        // I file da conservare: tutti quelli che servono ad aprire l'app
        globPatterns: ['**/*.{html,js,css,svg,png}'],
      },
    }),
  ],
})
