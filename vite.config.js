import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Configurazione di Vite, lo strumento che avvia il server di sviluppo e crea la build.
// Anche Vitest legge questo file, quindi non serve una configurazione separata per i test.
export default defineConfig({
  // GitHub Pages pubblica il sito in una sottocartella: calibro45.github.io/accordatore/
  // Deve coincidere con il nome del repository, altrimenti la pagina resta bianca.
  base: '/accordatore/',

  // Il plugin insegna a Vite a capire il JSX e aggiorna la pagina quando salvi un file.
  plugins: [react()],
})
