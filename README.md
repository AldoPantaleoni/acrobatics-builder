# Acrobatics Studio — beta web

Applicazione statica di artistic swimming per archivio movimenti acrobatici e coach card. Si apre con un link su Mac, Windows e iPad, senza installazione né account. Non usa framework, API, analytics o servizi applicativi. GitHub Pages serve soltanto i file statici.

## Dati e backup

Movimenti, coach card, team e competizioni sono salvati come JSON nel `localStorage` del browser, con la chiave già usata dalla versione HTML locale (`swimming-acrobatics-studio-v1`). La build non modifica la chiave né il formato dei progetti esistenti. Il tema usa una chiave separata. Il service worker conserva solo i file dell'app, mai le coach card.

**Ogni browser e ogni indirizzo ha dati propri.** Il link GitHub Pages ha un'origine diversa dal file HTML locale: per trasferire dati già creati, aprire la vecchia app aggiornata, premere **Esporta backup**, poi sul link pubblico premere **Importa backup**. Il file è JSON leggibile e non cifrato: conservarlo con cura e non aggiungerlo al repository. L'importazione valida il formato e chiede conferma prima di sostituire i dati del browser corrente. Non c'è sincronizzazione.

La beta pubblicata parte vuota. La coach card di esempio che era nel codice è stata rimossa dal sorgente pubblico; una copia già salvata nel browser rimane nei dati locali.

## Build e verifica locale

Serve Node.js 20 o successivo solo per la build. Non ci sono pacchetti da installare.

```bash
cd outputs/acrobatics-studio
npm run build
npm run preview
```

Aprire `http://localhost:4173/`. Il comando `preview` funziona su Mac e Windows e serve solo per la verifica locale. Verificare che si possano creare un movimento e una coach card, esportare un backup, reimportarlo e ricaricare la pagina. Per provare l'uso offline, caricare la pagina una volta con connessione, chiuderla, disconnettersi e riaprirla. Il service worker richiede HTTPS o `localhost`; non funziona aprendo direttamente `file://`.

La build copia in `dist/` soltanto HTML, manifest, icone e service worker. Tutti i riferimenti sono relativi (`./`), quindi funzionano anche sotto il percorso `/<repository>/` di GitHub Pages.

## Pubblicazione su GitHub Pages

Usare **questa cartella** come radice di un repository GitHub separato: non pubblicare l'intera cartella `outputs/` o il progetto che la contiene, perché potrebbero contenere file privati.

1. Su GitHub creare un repository **pubblico e vuoto**, per esempio `acrobatics-studio-beta`, senza README o altri file iniziali.
2. Nel terminale entrare in `outputs/acrobatics-studio` ed eseguire:

```bash
git init -b main
git add .gitignore .github/workflows/pages.yml README.md package.json build.mjs preview.mjs index.html manifest.webmanifest sw.js icons/icon-180.png icons/icon-192.png icons/icon-512.png
git commit -m "Prepara beta web"
git remote add origin https://github.com/USERNAME/acrobatics-studio-beta.git
git push -u origin main
```

3. Sostituire `USERNAME` e il nome del repository con quelli reali. Su GitHub aprire **Settings → Pages → Build and deployment → Source** e scegliere **GitHub Actions**.
4. In **Actions**, controllare il workflow **Pubblica beta**. Se il primo avvio è avvenuto prima di attivare Pages, avviarlo nuovamente con **Run workflow**.
5. Attendere il completamento del job `deploy`. Il link sarà `https://USERNAME.github.io/acrobatics-studio-beta/` (oppure il nome effettivo del repository). Ogni push successivo su `main` ricompila e pubblica.

La `.gitignore` esclude `dist/`, pacchetti locali e file JSON di backup. Prima del push verificare comunque `git status --short`: nel commit devono esserci solo i file elencati sopra, mai backup, credenziali o dati reali.

## iPad e limiti

Su iPad aprire il link in Safari con **iPadOS 15.4 o successivo** (l'importazione dei movimenti usa il controllo nativo `<dialog>`). La pagina è responsive e usa controlli touch; dal menu Condividi si può scegliere **Aggiungi alla schermata Home** per usarla come web app. Dopo il primo caricamento online, il service worker rende disponibili i file dell'app anche offline. Se Safari cancella i dati del sito o si usa una finestra privata, i dati locali e la cache possono sparire: esportare backup regolari.

GitHub Pages non offre account, sincronizzazione tra dispositivi, collaborazione, backup automatici remoti o accesso riservato. Queste funzioni richiederebbero un backend o un altro servizio e non fanno parte di questa beta.
