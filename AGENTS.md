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
Puoi dare più immagini allo stesso livello: ad ogni partita ne viene scelta una a caso.

### Metodo consigliato (cartella per livello)
Metti i file in `assets/img/level-1/`, `assets/img/level-2/`, ... `assets/img/level-5/`.

- Nomi facili: `1.png`, `2.png`, `3.jpg`, ... (il gioco prova i numeri in sequenza).
- Oppure usa nomi qualsiasi e crea `assets/img/level-1/manifest.json` con l'elenco:
  `["saetta.png", "mater.jpg", "sally.webp"]`
  (in alternativa `manifest.txt`, un nome per riga).
- Evita di lasciare "buchi" nei numeri (1,2,4): il rilevamento automatico si ferma al primo buco.

### Compatibilità (file singolo)
Funziona ancora il vecchio schema: `assets/img/level-1.png` (o `.jpg/.jpeg/.webp`,
`cars-1.png`, `livello-1.png`) per ogni livello.

- Se non c'è nessuna immagine, viene usata un'immagine di esempio generata in codice: il gioco è
  quindi sempre giocabile anche senza immagini.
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
