# MatematikON — Interaktivna matematika za osnovnu školu (5–8. razred)

**MatematikON** je besplatna, 100% statička web platforma za učenje i vežbanje matematike u starijim razredima osnovne škole (5–8. razred) na srpskom jeziku, sa potpunom podrškom za **Ćirilicu i Latinicu**, kao i za **Svetlu i Tamnu temu** i **offline PWA** rad.

---

## Status razreda

- **5. razred — Kompletan:** 5 oblasti, 59 lekcija i priprema za pismene zadatke, 1.272 varijante zadataka u Pametnom vežbanju, 6 interaktivnih laboratorija, 5 pismenih testova (Grupa A i B), PowerPoint studio (`.pptx`), Rad u svesci, Podsetnik formula, Takmičarski kutak (15 zadataka) i Izveštaj napretka.
- **6. razred — U aktivnoj izradi (Faze 1–6):** 6 oblasti (Celi brojevi, Trougao, Racionalni brojevi, Četvorougao i preslikavanja, Površina trougla i četvorouglova, Koordinatni sistem, proporcionalnost, procenti i podaci) + Inicijalni test, 4 pismena zadatka, 6 laboratorija, Podsetnik i Takmičarski kutak.
- **7. i 8. razred — U pripremi.**

---

## Lokalno pokretanje i verifikacija

Projekat je 100% statički (nema `npm` zavisnosti).

```bash
# 1. Sinhronizacija korena (uključujući grades/) -> dist/ i generisanje GitHub Pages kopije (_site/)
python3 scripts/build-pages.py --sync

# 2. Potpuna automatizovana QA provera (sintaksa, matematika, parser, PPTX/SVG, HTML/CSS/PWA, sync)
python3 scripts/qa_verify_all.py

# 3. Lokalni server za pregled
python3 -m http.server 5176 --bind 127.0.0.1 --directory dist
```

Zatim otvori `http://127.0.0.1:5176` u pregledaču.
