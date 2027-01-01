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

## Instagram
- Câmpul `instagram.stare` al unei postări urmează aceleași stări și cere aprobare separată de la Ionuț. Dacă lipsește, postarea apare doar pe Facebook.
- Se publică numai pe contul din `instagram.cont`.

## Ghid
Modul de lucru, regulile și codul sunt descrise în `GHID.md`.
