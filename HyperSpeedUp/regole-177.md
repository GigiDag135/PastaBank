# Ricerca 177 · Perché da fine agosto 2026 il bot non guadagna · REGOLE (scritte prima dei numeri, 3 dic 2026, con GPT)

Diagnosi (simulazione, 28 ago-22 nov 2026, conto −19%): BTC 63k → 86k (22 set) → laterale 81-85k in ottobre → 78k → 61k a novembre.
46 operazioni, tutte long. Dal 29 set al 4 nov circa 25 stop di fila (−1R), quasi tutti BTC mom1h/kel1h + aggiunte PiramidBoost. Operazioni al mese raddoppiate (20 contro 10).
Due problemi: rotture false ripetute in un laterale dopo un forte rialzo; nessuno short nella discesa veloce (la modalità ribasso arriva tardi).

## Ipotesi (una sola versione ciascuna, da sole contro la base; rischio, stop e PiramidBoost invariati)
- A · pausa dopo una serie: dopo 3 stop loss di fila sulla stessa moneta e stesso lato (una posizione con le sue aggiunte = un episodio; una chiusura non in stop interrompe la serie), niente nuove entrate su quella moneta/lato per 7 giorni dalla terza perdita.
- B · filtro laterale: efficienza BTC a 30 giorni = |chiusura oggi − chiusura 30 g fa| / somma dei 30 movimenti giornalieri; sotto 0,20 niente nuovi long (BTC, ETH, SOL). I long aperti restano.
- C · short anticipati: gli short della modalità ribasso (stessi segnali, moneta più debole) ammessi anche quando BTC chiude sotto la media 50 giorni e la media 50 è più bassa di 10 giorni prima. Decisa alla chiusura, vale dal giorno dopo.

## Periodi
2018-22 e 2023-26; Bitfinex 2014-mar 2018 solo per le promosse, regole congelate, solo per confermare la direzione.

## Passa solo se (in TUTTI e due i periodi)
1. Rapporto rendimento/discesa migliore di almeno il 10%.
2. Rendimento perso al massimo 5 punti.
3. Discesa massima non peggiore.
4. Con costi doppi il rapporto resta migliore.
5. Holm sulle 3 ipotesi: p < 0,05 (bootstrap a blocchi di 20 giorni sulla differenza dei rendimenti giornalieri).
6. Il risultato non dipende da una sola operazione.
Solo riportato: cosa sarebbe successo dal 28 ago 2026.

## Round 2 (scritto prima dei numeri, proposta di GPT dopo che A, B, C non sono passate)
- D · stop più largo quando il mercato è nervoso: volatilità BTC = ATR 14 giorni / prezzo (giornaliera, decisa alla chiusura, vale dal giorno dopo).
  Se supera di almeno il 50% la sua mediana degli ultimi 180 giorni, le NUOVE operazioni hanno lo stop iniziale a 2,5 ATR invece di 2 (×1,25),
  con la stessa perdita in $ allo stop (posizione più piccola). Pareggio, uscite parziali, PiramidBoost e tutto il resto invariati. Nessun allargamento dopo l'entrata.
Passa con gli stessi criteri 1-4 e 6; test statistico: p < 0,05 (ipotesi unica del round).
