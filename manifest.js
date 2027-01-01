// La carta d'identità dell'app: il telefono la legge quando si aggiunge TuneIQ alla schermata Home.
// vite.config.js la trasforma nel file manifest.webmanifest della build.
export const manifest = {
  name: 'TuneIQ, accordatore per chitarra e basso',
  short_name: 'TuneIQ', // quello sotto l'icona: se è lungo, il telefono lo taglia
  description: 'Accordatore cromatico per chitarra e basso. Funziona anche senza rete.',
  lang: 'it',

  // Lo stesso colore di --sfondo in index.css: qui le variabili del CSS non si possono usare.
  // Colorano la schermata di avvio e la barra in alto, così l'app non lampeggia di bianco.
  background_color: '#15181d',
  theme_color: '#15181d',

  // Si apre a tutto schermo, senza le barre del browser
  display: 'standalone',
  orientation: 'portrait',

  // I percorsi partono da "base" (vedi vite.config.js), quindi qui non serve /tuneiq/
  icons: [
    { src: 'icona-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icona-512.png', sizes: '512x512', type: 'image/png' },
    // "maskable": Android può ritagliarla a cerchio, perché il disegno sta tutto al centro
    { src: 'icona-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
