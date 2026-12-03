# Ricerca 176 · HyperSpeedUp nelle fasi orso · REGOLE (scritte prima dei numeri, 3 dic 2026, con GPT)

Solo sulla copia HyperSpeedUp: il bot vero (cashmkr-server.zip) non si tocca. Base = bot.js (assetto 7, BTC ETH SOL, «solo la più forte», PiramidBoost, modalità ribasso).
Controllo della base: 2018-22 107,9%/anno disc. 29,3% · 2023-26 147,2%/anno disc. 18,9% (come ricerca 077).

## Fase orso (definizione unica, decisa prima)
Orso = chiusura giornaliera BTC sotto la media semplice di 200 giorni E media 200 più bassa di 20 giorni prima.
Si decide alla chiusura e vale dal giorno dopo. Rialzo = tutto il resto.

## Ipotesi (una sola versione ciascuna, provate da sole contro la base)
- H1 · rischio long dimezzato in orso: i long in orso con quota × 0,5 (da 0,8% a 0,4%). Gli short non cambiano.
- H2 · short di ribasso anche in orso: gli short della modalità ribasso (kelSR, stessi segnali, sulla moneta più debole) aperti anche quando è orso, oltre che quando la modalità ribasso è accesa.
- H3 · filtro funding sugli short in orso: NON provabile ora (il simulatore usa un funding fisso, non lo storico vero). Dichiarata inconcludente; si fa solo se servono dati.
- H4 · uscita a tempo dei long in orso: chiusi dopo 32 candele da 15 minuti (8 ore) se il prezzo non ha mai toccato entrata + 1 ATR (= metà della distanza dello stop di 2 ATR). Stop e altre uscite invariate.

## Periodi
2018-22 (sviluppo, conta soprattutto il 2022) · 2023-26 (controllo). Bitfinex 2014-mar 2018 (BTC, BTC+ETH dove ci sono): una sola volta, solo per le ipotesi promosse, a regole congelate.

## Passa (in TUTTI e due i periodi)
1. Rendimento annuo nei giorni di orso: almeno +5 punti. (H1: invece discesa nei giorni di orso almeno −20% relativo e rendimento totale perso al massimo il 5% relativo.)
2. Rendimento annuo nei giorni di rialzo: perso al massimo 2 punti (H1: vale il punto 1).
3. Rendimento totale: perso al massimo 2 punti (H1: 5% relativo). Discesa massima totale: non peggiora.
4. Con costi doppi (commissioni e slittamento ×2) il vantaggio resta.
5. Holm sulle ipotesi provate: p < 0,05 (bootstrap a blocchi di 20 giorni sulla differenza dei rendimenti giornalieri nei giorni di orso, i due periodi insieme).
6. H2: almeno 30 short in più nei giorni di orso, sennò inconcludente.
Solo le ipotesi promosse si possono combinare, come prova nuova.

## Round 2 (scritto prima dei numeri, 3 dic 2026, proposta di GPT dopo che H1-H4 non sono passate)
Diagnosi: la discesa massima 2018-22 (29,3%) va dal 25 lug al 12 nov 2018, tutta in orso; quella 2023-26 (18,9%) dal 28 ago al 6 nov 2026, fuori dall'orso.
- H5 · freno sulla discesa del conto: conto valutato a ogni candela (posizioni comprese) e suo massimo. Quando il conto è almeno −15% dal massimo,
  le operazioni NUOVE e le aggiunte di PiramidBoost hanno rischio dimezzato (0,8% → 0,4%) finché il conto non fa un nuovo massimo. Le posizioni aperte non cambiano.
  Soglia 15% fissa, nessuna ottimizzazione dopo.
Passa se: discesa massima ridotta almeno del 20% relativo (nel periodo dove avviene, e non peggiore nell'altro); rendimento totale perso al massimo 5 punti;
nel 2023-26 perso al massimo 2 punti; con costi doppi il vantaggio resta. Ipotesi unica del round: nessuna correzione per test multipli oltre al round 1 già fallito.
