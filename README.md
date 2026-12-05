Timer Respiro

Un timer web minimalista e mobile-friendly realizzato con HTML, CSS e JavaScript vanilla per scandire esercizi di respirazione e gestire momenti di tensione.

Questo repository nasce anche come laboratorio pratico personale per esercitarsi sullo sviluppo web di base e sui concetti fondamentali di rete e amministrazione di sistema.

Struttura del progetto

index.html: struttura semantica della pagina con viewport configurato per dispositivi mobili.

style.css: impaginazione responsive centrata (100dvh, clamp(), tabular-nums) ottimizzata per il tocco.

app.js: logica del timer basata su setInterval, gestione dello stato (attivo, secondi) e aggiornamento del DOM.

Avvio in locale

Per testare il progetto sul proprio computer senza dipendenze esterne, è sufficiente avviare un server HTTP statico dalla cartella del progetto:

python3 -m http.server 8000


Aprire poi http://localhost:8000 nel browser.

Spunti di studio (Sysadmin & Web Dev)

Rete e DNS: verifica della risoluzione locale (localhost / 127.0.0.1), analisi delle risposte con ping, dig o nslookup e gestione dei record DNS (A, CNAME) in fase di pubblicazione.

Sviluppo Web: separazione tra struttura, presentazione e logica, gestione degli eventi con addEventListener e adattamento dell'interfaccia a schermi smartphone.
