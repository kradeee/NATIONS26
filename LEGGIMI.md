# Nations 26

Versione 0.11.3 per giocatore singolo contro il computer. Tutti gli elementi grafici e sonori, il motore 3D e i caratteri necessari alla partita sono inclusi nel file HTML.

## Giocare

Apri Nations26.html con Chrome o Edge aggiornato. Serve WebGL 2 con accelerazione grafica attiva. Usa il pulsante in alto a destra per lo schermo intero. Se la partita va a scatti, in Impostazioni imposta Grafica su Fluida. Su telefono è preferibile ruotare lo schermo in orizzontale.

In alto scegli tra **Nazionali** e **Club**. In **Gioca ora** la squadra a sinistra è la tua. Seleziona le squadre con le frecce ai lati delle bandiere. Scegli la difficoltà e il tempo di gioco. Due tempi da due minuti corrispondono a circa quattro minuti di gioco effettivo, più le interruzioni.

In **Torneo** scegli l'avversaria della semifinale. Il gioco simula l'altro incontro. Il pareggio non è ammesso: scegli tu come si decide.

In **Formazioni** scegli il modulo e la mentalità. Tocca due giocatori per scambiarli. Puoi mettere un portiere solo al posto di un altro portiere. Il modulo sposta i giocatori secondo l'ordine in formazione, quindi verifica i ruoli dopo ogni modifica. Il browser memorizza le scelte prepartita se l'archiviazione locale è disponibile. Durante l'incontro entra in pausa per fare fino a cinque cambi. Le modifiche fatte in partita valgono solo fino al fischio finale.

## Novità della versione 0.11.3

**Menu con il controller.** Il pulsante selezionato ha un bordo bianco ben visibile in tutte le schermate, anche in pausa e a fine partita. Ogni spinta dello stick sposta di un solo passo. All'intervallo e a fine partita la selezione aspetta che lo stick torni al centro, e i pulsanti premuti nel primo istante non contano. Con il mouse il bordo compare passando sopra i pulsanti.

**Ripresa del portiere.** Quando un portiere ha il pallone in mano, o batte il rinvio dal fondo, gli avversari escono dall'area. I suoi compagni si aprono: centrali larghi al limite dell'area, terzini sulle fasce, gli altri più avanti.

**Lanci lunghi del portiere.** Tieni premuto il tasto del tiro per scegliere la forza, con la direzione per scegliere dove: da circa 30 a 75 metri. Un tocco breve lancia al compagno messo meglio. Vale con le mani, con i piedi e sul rinvio dal fondo.

## Novità della versione 0.11.2

**Linea difensiva.** I centrali non arretrano più fino ai pali quando il pallone è sulla trequarti: tengono il limite dell'area e scendono solo se il pallone si avvicina. Chi viene superato rientra di corsa. Vale per entrambe le squadre.

**Attacco della CPU.** Contro una difesa più alta il computer prova il tiro dal limite se ha la visuale libera e lancia i compagni che scattano alle spalle dei difensori.

## Novità della versione 0.11.1

Il gioco è più leggero. Il cielo e la città vengono calcolati solo dove si vedono. Bagliore delle luci e correzione completa dei colori sono ora riservati a Ultra, i fili d'erba su Alta sono meno. Se i fotogrammi arrivano in ritardo, il gioco riduce da solo la risoluzione della scena, un passo alla volta, senza toccare menu e scritte.

## Novità della versione 0.11

**Braccia e movimenti.** Bicipiti, gomiti, avambracci e polsi sono modellati, le maniche seguono il braccio e le mani sono chiuse a pugno morbido. Busto, collo, braccia e mani reagiscono con un leggero ritardo ai cambi di velocità. Ogni giocatore porta le braccia a modo suo. Chi frena di colpo punta i piedi.

**Esultanze.** Il marcatore ha dodici esultanze: scivolata sulle ginocchia, aeroplano, ruota, salti mortali, salto con mezzo giro, due balli, mano all'orecchio, dito sulle labbra, cuore, dita al cielo e pugno sulla maglia. Ognuno ha la sua preferita, che non si ripete due volte di fila. I compagni arrivano, abbracciano, saltano e a volte ballano con lui. Il portiere esulta da solo, gli avversari reagiscono in modi diversi. La scena dura circa sei secondi con tre inquadrature e si può saltare. Chi sbaglia un tiro si mette le mani nei capelli, chi fa fallo protesta.

**Portieri.** Con il pallone in mano stanno in piedi e lo tengono con due mani davanti al petto. Il lancio, il rotolamento e il rinvio hanno una rincorsa del gesto: il pallone parte dopo circa sei decimi di secondo.

**Contrasti più equi.** La CPU entra meno spesso e può sbagliare: conta quanto il pallone è lontano dal piede, quanto corri, il livello, il lato e se proteggi palla. Chi sbaglia l'intervento resta indietro. Con uno scatto prolungato il pallone resta più esposto. Vale anche per i tuoi contrasti.

**Fuori dallo stadio.** Piazza, parcheggi, viali con traffico, giardini, isolati, grattacieli, tifosi in arrivo e colline all'orizzonte, o le Alpi dietro San Siro. L'Arena Europa ha una facciata con lame di metallo, illuminate di notte. Si vede nella presentazione e nella ripresa finale, che esce dal tetto. La città è inventata.

**Grafica.** Cielo con nuvole in movimento, stelle e luna, fili d'erba veri nelle inquadrature basse, bagliore delle luci e correzione dei colori. L'erba si vede con Grafica su Alta o Ultra, bagliore e correzione solo su Ultra.

**Versione web.** La cartella docs contiene lo stesso gioco come sito, vedi Pubblicare su GitHub Pages.

## Novità della versione 0.10

**Attacco.** Ogni compagno valuta alcune posizioni intorno al proprio ruolo e sceglie quella libera, raggiungibile da un passaggio e fuori dalla linea di tiro. Gli attaccanti non si fermano più davanti al portiere: con il pallone al centro restano larghi, con il pallone sulla fascia occupano primo palo, dischetto e secondo palo. I tiri non vengono più fermati dai compagni.

**Difesa.** Vicino alla propria area i difensori marcano gli avversari più pericolosi, invece di coprire solo una zona.

**Portieri.** Bloccano con le mani i tiri alla loro portata, si rialzano e tengono il pallone al petto. I tiri forti, alti o molto angolati possono essere respinti, di lato. Nessuno può togliere il pallone dalle mani. Con il tuo portiere: passaggio per lanciare con le mani, tiro o lancio per il rinvio lungo. Dopo 8 secondi rinvia da solo. Un retropassaggio si gioca con i piedi.

**Fine tempo.** Nel recupero il cronometro rallenta nelle partite brevi, così un minuto dura almeno 6 secondi. Scaduto il recupero, l'arbitro lascia finire l'attacco: fischia quando la squadra perde il pallone, torna indietro o l'azione si spegne, al massimo dopo 40 secondi. Angoli, punizioni offensive e rigori si battono. Il tabellone mostra «Ultima azione».

**Fischio finale.** Il pallone resta a rotolare e i giocatori rallentano ognuno con i suoi tempi. La telecamera scende sul prato, poi sale sopra lo stadio, e solo allora appare il menu. Si può saltare.

## Novità della versione 0.9

**Controller Xbox.** Collega il controller via USB o Bluetooth, apri il gioco e premi un tasto: il browser lo vede solo da quel momento. Funziona anche nei menu. I comandi seguono lo schema Classico di EA Sports FC, l'erede di FIFA. L'elenco completo è più sotto e nel gioco in Impostazioni → Controller Xbox. La levetta è analogica. Se il controller si scollega, la partita va in pausa.

**Recupero.** A fine tempo si giocano minuti in più, da 1 a 9, secondo gol, falli, cartellini, cambi e riprese. Nei supplementari da 1 a 4. Il tabellone mostra +N e il tempo trascorso. Si può disattivare.

**Se è pari.** Prima della partita scegli una formula:

- Pareggio valido, solo in amichevole.
- Supplementari e rigori: due tempi da 15 minuti.
- Subito rigori.
- Golden gol: nei supplementari il primo gol chiude la partita.
- Silver gol: vince chi è avanti dopo il primo supplementare.
- Solo rigori: niente partita.
- Chi segna vince: il primo gol chiude la partita in qualsiasi momento.

**Orario.** Giorno, tramonto e notte. Di notte gli spalti sono in penombra con qualche flash, i fasci dei riflettori scendono sul campo e ogni giocatore ha più ombre.

**San Siro.** Il secondo stadio si ispira a quello di Milano: tre anelli ripidi, il terzo su tre lati, settori rosso, verde, blu e arancio, undici torri con le rampe e travi rosse sul tetto. È una ricostruzione semplificata, senza misure ufficiali.

## Novità della versione 0.8

**Palloni vaganti.** Ogni giocatore calcola dove può raggiungere il pallone e ci va. Il giocatore controllato raccoglie da solo una palla libera vicina se non premi direzioni o se ti muovi verso di lei. I compagni la inseguono anche quando il più vicino è il tuo.

**Rimesse laterali.** Si battono con le mani. Quattro compagni si smarcano e gli avversari li seguono. Il gioco aspetta fino a 7 secondi: scegli la direzione, poi passaggio per una rimessa corta o filtrante per una lunga.

**Riaggressione.** Persa la palla, per circa tre secondi e mezzo fino a tre compagni vicini chiudono sul portatore. Poi uno contiene e uno copre. Lo stesso vale per la CPU.

**Cambio giocatore.** Il gioco sceglie chi può arrivare prima, non solo chi è più vicino. La freccia bianca indica il prossimo. Un altro tocco passa a quello dopo. Se tieni premuto, resta il giocatore attuale e pressa. Con il mouse puoi cliccare direttamente un compagno. Il cambio funziona anche a palla vagante.

**Contrasti.** Il difensore affonda con la gamba tesa. L'esito si decide quando il piede arriva: palla vinta, palla che schizza via, intervento a vuoto o fallo. Chi la perde barcolla. Nei duelli in corsa i giocatori si appoggiano spalla a spalla.

**CPU.** Prima di passare controlla se un avversario copre la traiettoria.

## Novità della versione 0.7

**Club.** Si può giocare, anche in torneo, con Cagliari, Inter, Milan, Juventus, Real Madrid, Barcellona, Manchester City e Bayern. Le maglie hanno strisce o metà e, se i colori si somigliano, la squadra avversaria usa una divisa alternativa. Non ci sono stemmi né sponsor. Le altre due semifinaliste del torneo dei club vengono sorteggiate.

**Stadio.** Le tribune e i cartelloni sono stati allargati, soprattutto negli angoli, dove coprivano la bandierina. Le telecamere ravvicinate non escono più dal recinto di gioco.

**Comandi.** In Impostazioni → Comandi → Configura ogni azione ha due assegnazioni. Si può usare qualsiasi tasto tranne Esc, ogni pulsante del mouse e la rotella. La rotella non vale per le azioni da tenere premute. Se un tasto è già occupato, le due azioni si scambiano. Lo stesso tasto può servire in attacco e in difesa.

**Mouse.** Quattro modalità: Spento, Solo pulsanti, Pulsanti e mira (predefinita), Mira e movimento. Con la mira, passaggi e tiri eseguiti col mouse vanno verso il cursore. Nelle punizioni il cursore sposta il bersaglio.

## Novità della versione 0.6

**Movimento.** Ogni giocatore accelera, frena e gira con limiti fisici. Lo scatto cresce per gradi e la velocità massima dipende dal giocatore, dalla stanchezza e dalla conduzione. Nei contatti pesano massa e velocità: una spallata può sbilanciare e far perdere il pallone.

**Contrasti e falli.** Il contrasto in piedi dipende dal lato da cui arrivi. In scivolata decide lo scarpino: prima il pallone è pulita, prima le gambe è fallo. Da dietro il rischio cresce. L'arbitro raggiunge il punto, può mostrare il giallo e, al secondo, il rosso. L'espulso lascia la squadra in dieci e non può essere sostituito.

**Punizioni e rigori in partita.** Entro circa 33 metri la telecamera passa dietro al tiratore. La barriera sta a 9,15 metri e salta. Con le frecce sposti il bersaglio, tenendo premuto il tasto del tiro regoli la potenza, rilasciando parte la rincorsa. I puntini mostrano la prima parte della traiettoria. Poca potenza dà un tiro più arcuato, oltre l'85% perdi precisione. Dopo 14 secondi il tiro parte da solo. Il computer calcia con le stesse regole.

**Pallone, portieri e colpi di testa.** Il pallone ha rotazione laterale e verticale, quindi gira attorno alla barriera e si abbassa. I palloni alti si giocano di testa. I portieri hanno un tempo di reazione e un allungo limitato, e nei rigori scelgono un lato.

**Aspetto dei giocatori.** looks.js assegna a ogni nome carnagione, capelli, barba, altezza e velocità. Faccia, collo, braccia e gambe usano lo stesso valore di carnagione, che resta uguale in ogni partita e dopo i cambi. Le schede sono indicative e si possono correggere in quel file. Palma, Cassano, Lontani, Romano, Mohya, Idrissi, Sherri, Massolin, Allan e Daiber hanno per ora un aspetto neutro. I volti sono modellati e non usano fotografie.

**Stadio.** Le tribune hanno gradoni, seggiolini, scale e spettatori singoli vestiti con i colori delle due nazionali, che esultano per la propria squadra. Ci sono bandiere, panchine, due maxischermi con punteggio e cartelloni in movimento. Con Grafica su Fluida il pubblico torna a essere un'immagine, su Alta viene disegnato il 70% degli spettatori.

## Novità della versione 0.5

I giocatori hanno un corpo unico con anatomia realistica al posto delle parti geometriche accostate. Maglia, pantaloncini, calzettoni, scarpe e capelli sono mesh separate che seguono lo stesso scheletro di 21 ossa. Volti, carnagioni, tagli di capelli, barbe e corporature variano. I portieri hanno maniche lunghe e guanti.

Camminata, corsa, passo laterale, calci e pose di attesa derivano da registrazioni di persone reali. Lo scatto è ricavato ampliando la corsa registrata. La cinematica inversa appoggia i piedi sull'erba, avvicina lo scarpino al pallone e guida le mani del portiere. Tuffi, esultanze e inclinazione in curva sono procedurali.

Nei rigori il tiratore prende la rincorsa, quindi il pallone parte circa sette decimi di secondo dopo il comando. Con Grafica su Alta o Ultra i giocatori proiettano ombre reali. Con Fluida restano le ombre semplificate e modelli più leggeri.

## Telecamera e conduzione

Per osservare la corsa e i tocchi del piede scegli **Impostazioni → Telecamera → Bordo campo**. La visuale TV resta quella predefinita. Il livello di dettaglio dei giocatori varia in base alla distanza e alla qualità grafica. Prima del calcio d’inizio la regia mostra da vicino il pallone a 32 pannelli.

In corsa il giocatore tiene la palla vicina. Con **Shift** la spinge più avanti e un avversario ha più spazio per intervenire. Per cambiare direzione in spazi stretti, rilascia lo scatto prima di sterzare. La simulazione approssima l’attrito sull’erba, l’effetto in volo, i rimbalzi e gli impatti contro pali, traversa e rete.

## Comandi

Questi sono i comandi iniziali. Tutti si possono cambiare, tranne Esc e Invio.

| Azione | Tastiera | Mouse |
| --- | --- | --- |
| Movimento | Frecce o WASD | Cursore, solo in modalità Mira e movimento |
| Scatto | Shift | |
| Passaggio | X | Sinistro |
| Tiro, tieni per caricare | C | Destro |
| Filtrante, o cross dalla bandierina | Z | Centrale |
| Cambio giocatore, tocca di nuovo per il successivo, tieni per pressare | Spazio | Sinistro |
| Pressing | E | |
| Contrasto | C | Destro |
| Scivolata | V, oppure Shift con il contrasto | Centrale |
| Cambia telecamera | T | |
| Pausa | P o Esc | |
| Salta filmato o replay | Invio, Spazio o Esc | Sinistro o destro |

Nei rigori finali usa sinistra, su e destra per scegliere tiro o parata. Se assegni Ctrl, Alt o Cmd, alcune combinazioni possono attivare scorciatoie del browser, per esempio Ctrl con W chiude la scheda. Sul touchscreen le etichette dei pulsanti si aggiornano in base al possesso.

Quando l'avversario riceve palla, controlli subito il giocatore di movimento più vicino a lui. Se premi Spazio e controlli già il più vicino, la selezione resta stabile. A palla libera il riferimento è il pallone. Il portiere difende in automatico. Durante un passaggio tra compagni il ricevitore va incontro al pallone e mantiene la selezione.

Il sorteggio avviene anche saltando la presentazione. Nel primo tempo attacchi verso destra e nel secondo verso sinistra. Nei supplementari si ricomincia allo stesso modo. La minimappa usa il bianco per i tuoi compagni, il rosso per gli avversari e l'arancione per la palla.

## Comandi del controller Xbox

LS e RS sono le levette. In questa versione i tasti del controller non si possono cambiare.

| Fase | Azione | Tasto |
| --- | --- | --- |
| Movimento | Muovi | LS |
| Movimento | Scatto | RT |
| Movimento | Corsa controllata | RB |
| Movimento | Proteggi palla | LT |
| Movimento | Finta | RS |
| Movimento | Allunga il pallone | RT + RS |
| Attacco | Passaggio | A |
| Attacco | Passaggio teso | RB + A |
| Attacco | Passa e vai | LB + A |
| Attacco | Lancio / Cross | X |
| Attacco | Cross alto | LB + X |
| Attacco | Cross teso | LB + RB + X |
| Attacco | Cross rasoterra | X + X |
| Attacco | Filtrante | Y |
| Attacco | Filtrante alto | LB + Y |
| Attacco | Filtrante teso | LB + RB + Y |
| Attacco | Tiro | B |
| Attacco | Tiro a giro | RB + B |
| Attacco | Pallonetto | LB + B |
| Attacco | Tiro potente | LB + RB + B |
| Attacco | Tiro rasoterra | B + B |
| Attacco | Finta di tiro | B poi A |
| Attacco | Chiama l’inserimento | LB |
| Attacco | Chiama l’appoggio | RB |
| Difesa | Cambia giocatore | LB |
| Difesa | Cambia con la direzione | RS |
| Difesa | Contrasto | B |
| Difesa | Contrasto duro | RB + B |
| Difesa | Scivolata | X |
| Difesa | Scivolata dura | RB + X |
| Difesa | Contieni | Tieni A |
| Difesa | Contieni col compagno | Tieni RB |
| Difesa | Passo laterale | LT |
| Difesa | Passo laterale veloce | LT + RT |
| Difesa | Uscita del portiere | Tieni Y |
| Portiere con palla | Lancio con le mani | A |
| Portiere con palla | Lancio lungo automatico | X |
| Portiere con palla | Lancio lungo: forza e direzione | Tieni B + LS |
| Calci piazzati | Mira | LS o RS |
| Calci piazzati | Punizione: tiro / passa / lancio | B / A / X |
| Calci piazzati | Angolo: cross / corto | X / A |
| Calci piazzati | Rimessa corta | A |
| Calci piazzati | Rimessa lunga | Tieni A o X |
| Calci piazzati | Rigore: tiro | LS e B |
| Calci piazzati | Rigore: tuffo | RS |
| Partita | Pausa | Menu |
| Partita | Telecamera | View |
| Partita | Attacco / Difesa / Normale | → poi → / ← / ↑ |
| Partita | Pressing di squadra | ↑ poi ← |
| Partita | Cambi | ↓ poi ↓ |

Differenze da FIFA: ogni direzione di RS esegue la stessa finta. Mancano le finte a stelle, passaggi e tiri di esterno (LT con un tasto), passaggi e lanci di precisione (RB con Y o X), secondo battitore, movimento manuale del portiere, tattiche su calcio d'angolo e fuorigioco. L'esecuzione usa la fisica di questo gioco, quindi le sensazioni cambiano.

Lo schema è stato confrontato con [FIFPlay](https://www.fifplay.com/fc-27-controls/) e [FIFAUTeam](https://fifauteam.com/fc-26-controls/), consultati a dicembre 2026.

## Pubblicare su GitHub Pages

La cartella docs è pronta. Nel repository apri **Settings → Pages**, in **Source** scegli **Deploy from a branch**, poi il ramo principale e la cartella **/docs**. Dopo qualche minuto il gioco è all'indirizzo mostrato in quella pagina.

- Il sito è pubblico: chiunque abbia l'indirizzo può aprirlo. Con il piano gratuito di GitHub anche il repository deve essere pubblico.
- Dopo la prima apertura i file restano nel browser e il gioco funziona senza rete. Da telefono si può aggiungere alla schermata iniziale.
- La versione web va servita da un sito: aprendo docs/index.html dal disco non parte. Per quello c'è Nations26.html.

## Progetto

Per modificare il gioco, usa Node.js 22 o successivo e dalla cartella del progetto esegui i comandi seguenti.

```sh
npm ci
npm test
npm run build
```

La compilazione produce Nations26.html e la cartella docs con la versione web. La rete serve solo per installare le dipendenze di sviluppo. Le licenze di Three.js, Anton, Barlow Condensed e Orbitron sono incluse nel file generato.

- teams.js contiene rose, divise e moduli.
- match.js gestisce simulazione, IA, regole, riprese di gioco, replay e rigori.
- looks.js descrive l'aspetto e il fisico di ogni giocatore.
- joy.js contiene esultanze e reazioni. joy.test.mjs le verifica insieme ai rilanci del portiere e alla tenuta del pallone.
- outside.js costruisce cielo, città, traffico e facciata. lawn.js disegna i fili d'erba, finish.js il bagliore e i colori. pace.js adatta la risoluzione alla velocità del computer.
- arena.js costruisce tribune, pubblico, bandiere, panchine e maxischermi.
- physics.test.mjs verifica scatto, contrasti, falli, espulsioni, punizioni, colpi di testa e carnagioni.
- stadium.js costruisce il mondo 3D, anima i modelli e gestisce le telecamere.
- models.js definisce il pallone e l’erba in primo piano.
- human.js crea i giocatori, i materiali e le divise.
- anim.js calcola le pose. motion.js lega la cadenza dei passi alla velocità.
- assets.js legge assets/players.bin, che contiene mesh e movimenti compressi.
- tactics.test.mjs verifica smarcamenti, prese del portiere, rilanci e retropassaggi.
- anim.test.mjs verifica scheletro, appoggio dei piedi e pose in ogni fase della partita.
- tools/ contiene gli script usati per generare la cartella assets. Servono solo per rifare i modelli e richiedono i file originali di MakeHuman e CMU.
- ball.js calcola il movimento del pallone. ball.test.mjs verifica la fisica, la geometria e il replay.
- gamepad.js traduce il controller Xbox in comandi. gamepad.test.mjs verifica ogni combinazione.
- grounds.js contiene stadi e orari: misure, colori e luci.
- rules.test.mjs verifica recupero, supplementari, golden gol, silver gol e rigori.
- controls.js gestisce le assegnazioni della tastiera. controls.test.mjs verifica la selezione, il pressing e i comandi.
- gameplay.test.mjs verifica i recuperi, il comportamento dei portieri e la rotazione in conduzione.
- game.js controlla menu, comandi, torneo, statistiche e audio sintetico.
- menu.html, style.css e cover.webp compongono l'interfaccia.
- sim.mjs simula otto partite e verifica che le coordinate rimangano valide e che le partite terminino.
- build.cjs incorpora codice e risorse nel file da aprire e prepara la cartella docs. web/ contiene le icone.

## Crediti dei modelli

Corpo, pelle, capelli e vestiti di partenza provengono da [MakeHuman](http://www.makehumancommunity.org), con licenza CC0. I movimenti provengono dal database CMU, libero anche per uso commerciale. The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. La conversione BVH è di B. Hahne (cgspeed).

## Rose e limiti

Le 106 schede derivano dalle convocazioni maschili di novembre 2026. Non si aggiornano automaticamente. I ruoli di dettaglio, le valutazioni, le scelte dei titolari e parte della numerazione sono interpretazioni di gioco. I modelli dei giocatori e degli arbitri sono generici. L'Arena Europa è immaginaria.

Le rose dei club seguono le pagine di Wikipedia in inglese, aggiornate alla chiusura del mercato estivo (settembre 2026) e consultate a dicembre 2026. Comprendono solo una parte della prima squadra. Cambi successivi non sono inclusi.

- [Italia, FIGC](https://www.figc.it/it/nazionali/news/si-apre-il-raduno-a-coverciano-mancini-abbiamo-lobbligo-di-convocare-ragazzi-giovani-si-sta-creando-un-bel-gruppo-aeruxekj)
- [Francia, FFF](https://media.fff.fr/uploads/files/dbf61339aae1167cfb51839b2171b1bd.pdf)
- [Spagna, RFEF](https://rfef.es/es/noticias/esta-es-la-lista-para-cerrar-la-fase-de-grupos-de-la-uefa-nations-lague)
- [Germania, DFB](https://www.dfb.de/maenner/nationalmannschaften/nationalmannschaft/team)

Questa versione usa regole semplificate per contatti, fuorigioco, portieri e calci piazzati. Le rimesse sono assistite. I cartellini dipendono dal tipo di intervento, senza vantaggio né squalifiche tra una partita e l'altra. Mancano infortuni, VAR, telecronaca, carriera e multiplayer. Il gioco salva le preferenze, mentre partite e tornei si azzerano chiudendo la finestra.
