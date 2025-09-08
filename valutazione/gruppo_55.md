# Gruppo 55

**Voto progetto (somma 4 task):** 30.82

## Punteggi Task 1
Criteri di valutazione:
- Business model: 2 %
- Stakeholders: 1 %
- Context diagram: 9 %
- Interfaces: 7 %
- Personas: 2 %
- Stories: 2 %
- Functional requirements (FR): 15 %
- Non‑functional requirements (NFR): 10 %
- Use cases: 10 %
- UCD (User‑Centered Design): 10 %
- Glossario: 10 %
- System design: 5 %
- Deployment diagram: 5 %
- Estimate by size: 3 %
- Product decomposition: 3 %
- Activity decomposition: 3 %
- Summary: 1 %
- Timesheet: 2 %

|   Gruppo |   Business model |   Stakeholders |   Context diagram |   Interfaces |   Personas |   Stories |   FR |   NFR |   Use cases |   UCD |   Glossario |   System design |   Deployment diagram |   est by size |   product decomposition |   activity decomposition |   summary |   timesheet | 8   |   punti |
|---------:|-----------------:|---------------:|------------------:|-------------:|-----------:|----------:|-----:|------:|------------:|------:|------------:|----------------:|---------------------:|--------------:|------------------------:|-------------------------:|----------:|------------:|:----|--------:|
|       55 |              100 |            100 |                90 |           75 |         70 |        75 |   90 |   100 |          95 |    95 |          75 |              50 |                  100 |           100 |                     100 |                      100 |       100 |         100 |     |     7.1 |

## Commenti Task 1
|   Gruppo | Commento Business model   | Commento Stakeholders   | Commento Context diagram                                                                     | Commento Interfaces                                                                                                                         | Commento Personas             | Commento Stories              | Commento FR                                                                                       | Commento NFR   | Commento Use cases                                                           | Commento UCD              | Commento Glossario                                                                             | Commento System design                      | Commento Deployment diagram   | Commento est by size   | Commento product decomposition   | Commento activity decomposition                     | Commento summary   |
|---------:|:--------------------------|:------------------------|:---------------------------------------------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------|:------------------------------|:------------------------------|:--------------------------------------------------------------------------------------------------|:---------------|:-----------------------------------------------------------------------------|:--------------------------|:-----------------------------------------------------------------------------------------------|:--------------------------------------------|:------------------------------|:-----------------------|:---------------------------------|:----------------------------------------------------|:-------------------|
|       55 |                           |                         | ambiente non interagisce col sistema, ma con I sensori, I gateways interagiscono col sistema | ambiente non si interfaccia col sistema, neanche I sensori, sono I gateways ad interfacciarsi, e la loro interfacce logica sono le api rest | manca admin, ruoli non chiari | poco dettagliate, manca admin | sign up non previsto, alcuni FR ridondanti (delete account e delete user, login e authentication) |                | ben fatto, manca solo il riferimento ai codici di errore definiti nelle spec | attore environment errato | molto intricato, computing unit appare per la prima volta, non e particolarmente significativo | manca db, hardware non fa parte del backend |                               |                        |                                  | ottimo breakdown, ottima parallelizzazione in gantt |                    |

## Punteggi Task 2
**Griglia valutazione Acceptance Test:**

| Failure | Percentuale |
|:-------|:-----------|
| 0       | 100% |
| 1‑5     | 95%  |
| 6‑20    | 90%  |
| 21‑40   | 80%  |
| 41‑60   | 70%  |
| 61‑80   | 60%  |
| 81‑100  | 50%  |
| 101‑149 | 30%  |
| 150‑200 | 20%  |

|   Gruppo |   Statement Coverage |   Branch Coverage |   Function Coverage |   Line Coverage |   #Fails Acceptance |   pt_Statement Cov |   pt_Branch Coverage |   pt_Function Coverage |   pt_Line Coverage |   fail_pct |   pt_acceptances |   punti |
|---------:|---------------------:|------------------:|--------------------:|----------------:|--------------------:|-------------------:|---------------------:|-----------------------:|-------------------:|-----------:|-----------------:|--------:|
|       55 |                  100 |              99.2 |                 100 |             100 |                   6 |                1.7 |                 1.69 |                    1.7 |                1.7 |        0.9 |             9.18 |   15.97 |

## Punteggi Task 3
**Griglia valutazione Task 3 (linee modificate → percentuale):**

| Intervallo | Percentuale |
|:-----------|:-----------|
| 0             | 100% |
| 1‑50          | 95%  |
| 51‑100        | 90%  |
| 101‑200       | 80%  |
| 201‑300       | 70%  |
| 301‑400       | 60%  |
| 401‑500       | 50%  |
| 501‑600       | 40%  |
| 601‑700       | 30%  |
| 801‑900       | 20%  |
| 901‑1000      | 10%  |

|   Gruppo |   Insertions |   Deletions |   Totale |   pct_total |   points5 |
|---------:|-------------:|------------:|---------:|------------:|----------:|
|       55 |            9 |           6 |       15 |        0.95 |      4.75 |

## Punteggi Task 4
|   Gruppo |   Docker |   punti |
|---------:|---------:|--------:|
|       55 |      100 |       3 |

## Contributo Studenti
Il coefficiente di contributo di ciascun studente si basa sulla percentuale di commit effettuati nel proprio gruppo (`commit / totale_commit`).
Gruppo di **4 persone** – soglie del coefficiente:
- oltre 75 % → 1.5
- 51‑75 % → 1.3
- 36‑50 % → 1.1
- 15‑35 % → 1.0
- 10‑14 % → 0.9
- 5‑9 % → 0.8
- 0‑4 % → 0.6

Gruppo di **3 persone** – soglie:
- oltre 75 % → 1.5
- 61‑75 % → 1.2
- 41‑60 % → 1.1
- 20‑40 % → 1.0
- 5‑9 % → 0.8
- 0‑4 % → 0.6

Il coefficiente catme pesa 0.8, quello dei commit 0.2, poi si scala in modo che il valore più alto del gruppo valga 1 e gli altri proporzionalmente.

|     ID | Cognome   | Nome           |   coefficiente catme |   commit |   coefficiente commit |   coefficiente progetto scalato |
|-------:|:----------|:---------------|---------------------:|---------:|----------------------:|--------------------------------:|
| 345027 | VRETO     | ERESTINA       |                 1.01 |       43 |                     1 |                            0.99 |
| 345220 | IANNELLO  | FILIPPO SIMONE |                 1.02 |       34 |                     1 |                            1    |
| 336415 | RROTANI   | ROKI           |                 1    |       36 |                     1 |                            0.98 |
| 346253 | MAESTRALE | SERGIO         |                 1.01 |       53 |                     1 |                            0.99 |

## Calcolo voti individuali
Per ciascun appello: `0,6 × voto esame + 0,4 × voto progetto`.
- Se il voto esame è **< 18** il risultato è **INS** (insufficiente).
- Se il totale è **≥ 32,5** viene assegnato **30 L**.
- Gli studenti con `esperimento = 1` ricevono **+1 punto** sul voto finale dell’appello (senza superare 30).

## Voti Studenti
|     ID | Cognome   | Nome           |   voto progetto |   esperimento | voto primo appello   | voto finale primo appello   | voto secondo appello   | voto finale secondo appello   | voto terzo appello            | voto finale terzo appello     |
|-------:|:----------|:---------------|----------------:|--------------:|:---------------------|:----------------------------|:-----------------------|:------------------------------|:------------------------------|:------------------------------|
| 345027 | VRETO     | ERESTINA       |           30.51 |             1 |                      |                             | 27,67                  | 30                            |                               |                               |
| 345220 | IANNELLO  | FILIPPO SIMONE |           30.82 |             0 |                      |                             | 21,83                  | 26                            |                               |                               |
| 336415 | RROTANI   | ROKI           |           30.2  |             0 |                      |                             | 10,50                  | INS                           | 18,23                         |  24                           |
| 346253 | MAESTRALE | SERGIO         |           30.51 |             1 | 26,00                | 29                          |                        |                               |                               |                               |