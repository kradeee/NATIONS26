# NATIONS26

[![Nations 26, calcio 3D nel browser](screenshots/copertina.jpg)](https://kradeee.github.io/NATIONS26/)

Gioco di calcio 3D nel browser, per giocatore singolo contro il computer. Tastiera, mouse o controller Xbox.

**Gioca:** https://kradeee.github.io/NATIONS26/

Serve un browser aggiornato con WebGL 2. In alternativa scarica `Nations26.html` e aprilo: contiene tutto il gioco in un solo file.

Comandi, novità di ogni versione, struttura del progetto e crediti sono in [LEGGIMI.md](LEGGIMI.md).

## Screenshot

Scene preparate con il motore del gioco, Grafica su Ultra.

| | |
| --- | --- |
| ![Partita vista dalla telecamera TV, con tabellone e minimappa](screenshots/partita.jpg) | ![Un attaccante supera un difensore](screenshots/duello.jpg) |
| ![Arena Europa di notte, vista da fuori](screenshots/arena-notte.jpg) | ![San Siro al tramonto](screenshots/san-siro-tramonto.jpg) |
| ![Esultanza in scivolata](screenshots/scivolata.jpg) | ![Salto mortale dopo un gol](screenshots/salto-mortale.jpg) |
| ![I compagni abbracciano il marcatore](screenshots/abbraccio.jpg) | ![Tuffo del portiere](screenshots/parata.jpg) |

## Sviluppo

Con Node.js 22 o successivo:

```sh
npm ci
npm test
npm run build
```

La compilazione aggiorna `Nations26.html` e la cartella `docs`, che è il sito pubblicato.

Progetto amatoriale, non affiliato a federazioni, club o giocatori.
