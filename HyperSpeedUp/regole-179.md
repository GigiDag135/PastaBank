# Ricerca 179 · interruttore automatico dei filtri (regole scritte PRIMA dei numeri, con GPT)

Idea di Gigi: "capire quando attivare il filtro e quando rimuoverlo autonomamente".

## Ipotesi
- T1 · short da crollo (S1 della 178: Keltner 1h short, senza filtro volatilità, solo con BTC < media 50 in discesa)
  gira sempre in OMBRA (S1 da sola, stessi prezzi, commissioni, slippage, stop). Le operazioni vere di S1 sono permesse solo se
  la somma R degli short ombra CHIUSI negli ultimi 30 giorni (finestra mobile, mai azzerata) è > 0. All'inizio spento.
  Le operazioni vere non entrano nel calcolo dell'ombra.
- T2 · filtro laterale B della 177 (niente nuovi long quando ER30 di BTC < 0,20) acceso solo mentre i long VERI del bot
  chiusi negli ultimi 30 giorni (finestra mobile, senza parziali e senza aggiunte PiramidBoost) sommano meno di −5R;
  si spegne appena la somma torna a −5R o più.

## Criteri (come 177/178)
Periodi 2018-22 e 2023-26. In tutti e due: rapporto (CAGR/discesa) +10% o più, CAGR al massimo −5 punti, discesa non peggiore,
vantaggio di rapporto anche con costi ×2. Bootstrap a blocchi di 20 giorni sulle differenze dei rendimenti giornalieri, Holm su T1 e T2.
In più (GPT): T1 almeno 30 short da crollo veri in totale; T2 almeno 30 giorni di filtro acceso in totale.
Nessun parametro (30 giorni, 0R, −5R, 0,20) si ritocca dopo aver visto i risultati.
