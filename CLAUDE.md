# PastaBank / CashMkr · istruzioni per Claude

Leggilo all'inizio di ogni sessione. Aggiornalo alla fine (ultima sezione). Tienilo corto.

## Come si lavora
- GitHub (GigiDag135/PastaBank, branch main) è l'unica versione buona: `git pull` prima di iniziare, push su main alla fine.
  Mai far caricare a Gigi uno zip sopra il repository.
- PRIMA di modificare CashMkr: scrivi la proposta nella risposta e aspetta il suo ok. Poi costruisci.
- Ogni funzione nuova ha un interruttore (comando Telegram o impostazione).
- Consegne sempre complete: lo zip intero, mai file singoli da sostituire a mano.
- Gigi non è un programmatore: italiano semplice, passi concreti, dove lanciare ogni comando (Mac o server).
- Mai inserire password o chiavi. Le chiavi di Hyperliquid restano solo sul server.
- Leggi solo i file che servono (server.js è grande: cerca con grep).

## Com'è fatto
- index.html: CashMkr nel browser (GitHub Pages), si apre anche dal PC di PastaCrypto in Jeriko OS.
- cashmkr-server.zip → cartella cashmkr-server/: il bot sul server Oracle (Ubuntu, utente ubuntu).
  server.js (bot Telegram e ordini), lib/core.js (strategia PastaBank v1), lib/engine.js, lib/hl.js (Hyperliquid).
  Guida per Gigi: LEGGIMI-SERVER.txt (aggiornala quando cambi i comandi). Aggiornamento sul server: aggiorna.sh.
  Per modificarlo: scompatta, modifica, ricompatta lo zip intero.
- Il bot manda a Jeriko OS (/api/cashmkr, segreto CASHMKR_SECRET) conti e impostazioni (`set`), che Pepper usa per le stime.
- Strategia: PastaBank v1 su BTC/ETH/SOL/XRP. Si torna alla V.2 solo se lo chiede Gigi.

## Impostazioni dal vivo
- Rischio adattivo acceso, "Solo la più forte" (/classifica 1), PiramidBoost acceso, Ibrido acceso (non agisce con l'adattivo).
- Dal vivo (15 nov 2026): adattivo 1,3% / 0,65%, tetto 2× (max 3%), PiramidBoost = assetto 🏃 6.
- Monete: BTC, ETH, SOL. XRP spenta con /moneta XRP off (15 nov 2026, ricerca 039 nella cartella del Mac): la classifica
  usa solo le monete accese. Gli short intelligenti restano come sono (ricerca 040: nessuna variante migliore).
- Assetti 1-10 in server.js (ASSETTI): scelti su 61 combinazioni (2018-22 e 2022-26). Se cambi i numeri di un assetto,
  cambiali anche in Jeriko-OS (pepper/stima.html, index.html, scarica/jeriko-pepper.zip con riferimenti.json).
- Modalità ribasso (/ribasso on|off, set.ribasso, spenta di partenza): costanti RIB in server.js (media 50, efficienza 30 g
  > 0,25, long × 0,5, funding 7 g HL < 0,7 pb/g → niente short). Pepper (pepper/stima.js) la simula con gli stessi numeri:
  se li cambi, cambiali in tutti e due. Ricerche 044-047 nella cartella research del Mac.

## Ultime modifiche (al massimo 10 righe, togli le più vecchie)
- 7 dic sera: HyperSpeedUp/caccia/diagnosi.js legge DIAG_FINO (troncone di diagnosi del gate 2.1, lo passa il motore di ricerca di Jeriko-OS); senza resta il 2025-01 di prima con un avviso. Bot invariato.
- 7 dic sera: confronto dei metodi della caccia (Gigi): HyperSpeedUp/caccia/retro/ (177 A-D, 178 S1-S2 con le regole di allora) e CACCIA_SOLO_SERIE in caccia-desk.js (scrive le serie senza giudicare). Resoconto in Jeriko-OS/strategyhunter/caccia/confronto/. Bot invariato.
- 6 dic sera: anti-fortuna nella caccia (Gigi): HyperSpeedUp/antifortuna.js (Deflated Sharpe + PBO, copia uguale di Jeriko-OS/strategyhunter/caccia/antifortuna.py) usato da caccia-desk.js prima della cassaforte. Bot invariato.
- 6 dic: caccia serale (Gigi): 3 idee a sera per HyperCrypto provate in HyperSpeedUp/caccia-desk.js contro il bot di oggi (buio fino al 2025-01, cassaforte dopo). Bot invariato: una CANDIDATA diventa proposta per Gigi. Istruzioni in Jeriko-OS/strategyhunter/caccia/PILOTA.md.
- 3 dic: ricerca 179 (con GPT): interruttori automatici. T1 short da crollo solo se la sua ombra di 30 g è in guadagno, T2 filtro laterale solo con i long di 30 g sotto −5R.
  NESSUNA PASSA (T1 si accende tardi: autunno 2026 −19%; T2 aiuta nel 2023-26 ma peggiora il 2018-22). Bot invariato.
- 3 dic: ricerca 178 (con GPT): gli short attuali (kelS/kelSR) hanno il filtro «volatilità bassa» e nei crolli si spengono. S1 Keltner 1h short senza filtro (con BTC < media 50 in discesa):
  dal 28 ago 2026 +0,8% invece di −18,9%, ma 2023-26 discesa 28% e +0,8R senza la migliore operazione. S2 Momentum 4h short: debole. NESSUNA PASSA. Bot invariato.
- 3 dic: ricerca 177 (con GPT): da fine ago 2026 −19% = ~25 stop long di fila nel laterale BTC 81-85k di ottobre + nessuno short nel crollo di novembre.
  A pausa 7 g dopo 3 stop, B filtro laterale (ER30 < 0,20), C short con SMA50 in discesa, D stop 2,5 ATR con volatilità alta: NESSUNA PASSA (A e B salvano l'autunno ma tagliano i grandi trend). Bot invariato.
- 3 dic: ricerca 176 (HyperSpeedUp, fasi orso, con GPT; regole-176.md scritte prima). Orso = BTC < media 200 e media in discesa. Base: orso +43%/a (2018-22) e +62%/a (2023-26).
  H1 rischio long 0,4% in orso, H2 short di ribasso anche in orso, H4 uscita a tempo, H5 freno -15% dal massimo: NESSUNA PASSA (meno discesa ma rapporto peggiore). Bot invariato.
- 2 dic: /minimo on|off (set.minUp, spento di partenza) in doOpen: entrate sotto 10 $ alzate a ~10,60 $ solo se il rischio resta ≤ rischio
  normale del conto, tetto libero e margine; non per PiramidBoost. Nato da Pippo (92 $) che saltava SOL il 1° dic in modalità ribasso.
