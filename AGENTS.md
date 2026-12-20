# Cars Puzzle — istruzioni per agenti e manutenzione

Web app per bambini: puzzle "jigsaw" a tessere quadrate con immagini di Cars.
Vanilla HTML/CSS/JS, zero dipendenze, PWA offline. Tutto il gioco è in `index.html`.

## File
- `index.html` — app completa (HTML + CSS + JS). Configurazione in cima allo `<script>`.
- `manifest.json` / `service-worker.js` — PWA installabile e offline.
- `assets/img/` — immagini dei livelli (opzionali).
- `assets/audio/` — MP3 opzionali della frase di vittoria.
- `assets/icons/` — icone PWA già generate.

## Aggiungere le immagini di Cars
Per ogni livello metti un'immagine in `assets/img/` con uno di questi nomi (il primo ha priorità):

| Livello | Nome consigliato | Alternative riconosciute |
|---|---|---|
| 1 | `level-1.png` | `level-1.jpg`, `level-1.webp`, `cars-1.png`, `livello-1.png` |
| 2 | `level-2.png` | `level-2.jpg`, `level-2.webp`, `cars-2.png`, `livello-2.png` |
| 3 | `level-3.png` | `level-3.jpg`, `level-3.webp`, `cars-3.png`, `livello-3.png` |
| 4 | `level-4.png` | `level-4.jpg`, `level-4.webp`, `cars-4.png`, `livello-4.png` |
| 5 | `level-5.png` | `level-5.jpg`, `level-5.webp`, `cars-5.png`, `livello-5.png` |

- Se il file non c'è, viene usata un'immagine di esempio generata in codice: il gioco è quindi
  sempre giocabile anche senza immagini.
- Formato consigliato: **4:3** (es. 1200×900 o 1600×1200). L'app legge le dimensioni reali e
  adatta griglia e proporzioni delle tessere, quindi altri rapporti funzionano comunque.
- Le immagini vengono tagliate in `cols × rows` tessere con `background-position`; non serve
  preprocessing né generare file per ogni pezzo.
- Dopo aver aggiunto/sostituito i file: hard refresh (⌘⇧R). Il service worker aggiorna la cache
  in background; se serve subito, cambia `CACHE` in `service-worker.js` (es. `cars-puzzle-v2`).
- I file opzionali assenti generano normali 404 nella console del browser: sono probe di
  rilevamento automatico, non errori di funzionamento.

## Livelli
| # | Griglia | Pezzi | Titolo |
|---|---------|-------|--------|
| 1 | 3×3 | 9 | Facilissimo |
| 2 | 4×3 | 12 | Facile |
| 3 | 4×4 | 16 | Medio |
| 4 | 5×4 | 20 | Difficile |
| 5 | 5×5 | 25 | Campione |

Per cambiare griglie o titoli: modificare `LEVELS` in `index.html`.
Per cambiare i percorsi immagine: modificare `IMAGE_SETS`.

## Come funziona il gioco
- **Trascinamento** con Pointer Events: ghost del pezzo segue il dito/mouse, la casella sotto il
  puntatore si evidenzia, al rilascio il pezzo scatta nella casella. Se la casella è occupata,
  il pezzo precedente torna nel vassoio (scambio).
- **Tocco**: tocca un pezzo (si evidenzia), poi tocca una casella. Toccare un pezzo già piazzato
  lo rimette nel vassoio. Funziona anche da tastiera (Invio/Spazio).
- **Mosse**: conta ogni piazzamento/scambio. Timer parte alla prima mossa.
- **Aiuto**: dopo 9 secondi di inattività (o tasto 💡) lampeggiano un pezzo e la sua casella.
- **Vittoria**: confetti, suoni WebAudio, voce "Ka-chow!" o un MP3 casuale in `assets/audio/`.
- **Progressi** in `localStorage`: `cp_max` (livelli sbloccati), `cp_last`, `cp_best_<n>`, `cp_muted`.

## Debug in console
`window.CARS_PUZZLE = { initLevel, LEVELS, getBest }` — es. `CARS_PUZZLE.initLevel(2)`.

## Audio opzionale
Mettere in `assets/audio/` uno tra `ka-chow.mp3`, `kachow.mp3`, `cars.mp3`, `vittoria.mp3`.
Vengono rilevati automaticamente e uno casuale viene riprodotto alla vittoria; senza file si
usa `speechSynthesis` ("Ka-chow!"). Il pulsante 🔊 attiva/disattiva tutto.
