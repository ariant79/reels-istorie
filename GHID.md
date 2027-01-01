# Firul istoriei: ghid de lucru

Reel-uri zilnice de tip „Cine e?” pe hartă cusută, pentru pagina de Facebook **Ionuț Costache AI** (page_id 1308825922313627). „Firul istoriei” e numele seriei. Pagina își poate schimba numele abia după ce trece restricția de 60 de zile de la ultima schimbare (în jur de 1 martie 2027; data exactă o arată Facebook).

## Reguli stabilite de Ionuț
- Nimic nu se publică fără „Aprobat” de la el, pentru fiecare fișier. O variantă nouă înseamnă o aprobare nouă.
- Cel mult o postare pe zi, seara.
- Eticheta „conținut creat cu AI” trebuie activată.
- De preferat personalități române; se acceptă și străini.
- Datele istorice se verifică în două surse. Dacă sursele diferă, i se spune.
- Fără portrete realiste sau fotografii ale oamenilor: pe fișă apare un simbol cusut.
- Răspunsuri în română, scurte.

## Cum se publică
Task programat „Postare zilnică pe Facebook”, zilnic la 18:32 (Europe/Bucharest). Citește `coada.json` de pe ramura main:
1. întâi postarea `aprobat` cu `zi` = data de azi;
2. dacă nu există, prima rezervă aprobată (fără `zi`, cu `data_minima` cel târziu azi);
3. în zilele din `zile_fara_postare` nu publică.

Stările și câmpurile sunt explicate în `README.md`. Fișierele stau în `media/`, sub 50 MB fiecare. Publicarea se face prin Composio (Facebook): `FACEBOOK_PUBLISH_PAGE_REEL` cu `is_ai_generated: true`.

La imagini eticheta AI nu se poate pune automat (eroare 403): Ionuț o pornește din Editează. La reel-uri e cerută automat, dar încă neconfirmată vizual de el.

## Cum se face un reel
Cerințe: Node, ffmpeg, Google Chrome (altă cale: variabila `CHROME`).

```
cd cod/reel && npm install
node render.mjs tolkien foto11 0 2 5 9     # probe în iesire/
node render.mjs tolkien video 11           # reel de 11 s, cu muzică
node render.mjs tolkien video 14           # ritmul vechi
```

Un episod nou = o intrare în `episoade.json`:
- `titlu` (rândul roșu), `ghicit`, `n` (numele), `h` (indiciul), `f` (două rânduri de text), `randuri` (fișa: etichetă, loc, dată, culoare);
- `art`: simbolul, desenat ca funcție în `solo.js` (ex. `carte`, `retorta`, `pian`, `disc`, `spada`);
- `st`: opririle. `p` = oraș din `bake.mjs`, `l`/`y` = eticheta, `c` = culoarea, `s: 1` = eticheta sub punct;
- `w`, `ox`, `oy`: cât de larg e cadrul și unde e centrat;
- `glob: 1` = harta devine glob (cere `ll` [lon, lat], `gc`, `R`); `glob: 2` = doar glob, pentru cei născuți în afara Europei.

Oraș nou: se adaugă în lista din `bake.mjs`, apoi `node bake.mjs`. Globul se reface cu `node bakeg.mjs`.

De verificat la probe: etichetele nu se suprapun cu placa de titlu, cu cronometrul sau între ele. Harta folosește datele Natural Earth din punctul de vedere al Ucrainei, pentru că varianta implicită desenează Crimeea la Rusia.

Muzica e originală: `muzica_11s.py`, `muzica_14s.py` (numpy, scipy).

## Restul codului
- `cod/reel/cover.mjs`, `logo.mjs`: coperta și logo-ul. Variantele finale sunt în `identitate/`.
- `cod/imagini/`: imaginile realiste „S-a întâmplat azi” (scene Blender `sc.py`, `sc2.py`, `gal.py`; compunere `card*.html`, `c*.mjs`).
- `cod/arhiva/`: scripturile episoadelor 1–6, păstrate ca referință; au căi vechi și nu rulează direct.

## Stadiu la 1 ianuarie 2027
- Publicate: episoadele 1–5 și imaginile „S-a întâmplat azi” din 30 decembrie și 1 ianuarie; ep. 6, Henri Coandă, e primul publicat de agent (31 decembrie).
- Aprobate: 2–4 ianuarie în ritmul de 11 s (Radu de la Afumați, Tolkien, Petru Poni); 5–9 ianuarie în ritmul de 14 s (Culianu, Heliade Rădulescu, Haskil, Maniu, Manoliu). Rezerve: Nadia Comăneci, Brâncuși (14 s).
- Test în curs: 11 s față de 14 s. Ionuț a hotărât să rămână așa, ca să vedem impactul. Comparația se face după 4 ianuarie și din nou după 9 ianuarie.
- De pregătit: săptămâna de după 9 ianuarie. Idei verificate doar în Wikipedia: 10 ian. Grigore Moisil (n. 1906), 11 ian. Carol Popp de Szathmári (n. 1812), 15 ian. Mihai Eminescu (n. 1850), 18 ian. Ioan Slavici (n. 1848), 24 ian. Badea Cârțan (n. 1849) sau Unirea, 31 ian. Mircea cel Bătrân (m. 1418).

## Cifre de pornire (31 decembrie 2026, seara)
| Reel | Durată | Vizualizări | Timp mediu | Ajung la final |
|---|---|---|---|---|
| Eroi și revoluționari | 71 s | 948 | 2,9 s | aproape nimeni |
| Marii inventatori | 42 s | 899 | 6,1 s | 5% |
| Henri Coandă (primele ore) | 14 s | 241 | 4,2 s | 17% |

La Coandă, cam jumătate au plecat în primele 5 secunde; de aici ideea ritmului de 11 s. Pagina avea 2 urmăritori.
