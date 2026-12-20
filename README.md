# Cars Puzzle 🏁🚗

Puzzle per bambini a tema **Cars**: trascina i pezzi nella griglia per ricomporre l'immagine.
5 livelli crescenti, funziona offline ed è installabile come PWA. Nessuna dipendenza: apri
`index.html` e giochi.

## Giocare
- Apri `index.html` nel browser oppure visita la pagina GitHub Pages del repository.
- Trascina un pezzo dalla zona **I pezzi** alla casella corretta. Su mobile puoi anche
  toccare un pezzo e poi la casella.
- Una casella occupata può essere sostituita: il pezzo precedente torna nel vassoio.
- Completa il puzzle per sbloccare il livello successivo. 💡 dà un aiuto, 🔄 ricomincia.

## Aggiungere le immagini di Cars
Metti le tue immagini in `assets/img/` usando i nomi `level-1.png`, `level-2.png`, … (va bene
anche `.jpg`/`.webp`). Senza immagini il gioco usa immagini di esempio generate in codice.
Dettagli e nomi alternativi in [`AGENTS.md`](AGENTS.md).

## Pubblicare
Il repository è pronto per GitHub Pages: imposta Source = `main` / root. Il service worker
viene registrato con `scope: './'`, quindi funziona anche se la pagina è in una sottocartella.

## Struttura
```
index.html          #'intera app
manifest.json       # PWA
service-worker.js   # cache offline
assets/img/         # immagini dei 5 livelli (da aggiungere)
assets/audio/       # MP3 opzionali
assets/icons/       # icone PWA
```
