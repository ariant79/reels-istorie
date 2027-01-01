# reels-istorie

Materialele și lista de postări pentru pagina de Facebook „Ionuț Costache AI”.

- `media/`: videoclipuri și imagini
- `coada.json`: lista de postări, în ordinea publicării

## Stări
- `de_aprobat`: nu se publică
- `aprobat`: urmează la rând
- `in_curs`: publicare începută; nu se reia fără verificare pe pagină
- `programat`: e deja programată pe Facebook; agentul o ignoră
- `publicat`: a apărut pe pagină

Doar Ionuț schimbă o postare din `de_aprobat` în `aprobat`. Se publică cel mult una pe zi.
Proiectul e gândit să fie public: fără parole, chei sau date personale.

## Seria zilnică și rezervele
- `zi`: postarea e legată de o zi anume și se publică doar în acea zi. Dacă ziua a trecut, nu se mai publică.
- `rezerva: true`: se publică numai în zilele fără o postare aprobată cu `zi` egală cu data de azi.

## Primul comentariu
- `comentariu`: text aprobat de Ionuț, pus de agent ca prim comentariu, pe ambele rețele. Dacă lipsește, nu se comentează. Fixarea o face Ionuț.

## Coperta
- `coperta`: imaginea standard a seriei (1080x1920), aprobată de Ionuț, din `media/coperti/`. Orice reel nou are una. Se face cu `cod/reel/coperti.mjs`: se schimbă doar data (la rezerve, tema).
- O copertă neaprobată nu se trece în `coada.json`.

## Instagram
- Câmpul `instagram.stare` al unei postări urmează aceleași stări și cere aprobare separată de la Ionuț. Dacă lipsește, postarea apare doar pe Facebook.
- Se publică numai pe contul din `instagram.cont`.

## Ecoul
- `ecoul/distributie.json`: grupuri și instituții propuse pentru distribuire (`tip`, `nume`, `link`, `oras`, `stare`) și istoricul distribuirilor făcute de Ionuț (`data`, `loc`, `post_id`). Fișierul e public: fără nume de persoane.
- `ecoul/cifre.json`: cifrele reel-urilor la 48 de ore.
- Agentul Ecoul scrie numai în aceste două fișiere și nu publică nimic.

## Ghid
Modul de lucru, regulile și codul sunt descrise în `GHID.md`.
