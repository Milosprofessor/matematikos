# MatematikOS (МатематикОШ) — Interaktivna matematika za osnovnu školu (5–8. razred)

**MatematikOS / МатематикОШ** je besplatna, 100% statička web platforma za učenje i vežbanje matematike u starijim razredima osnovne škole (5–8. razred) na srpskom jeziku, sa potpunom podrškom za **Ćirilicu (`МатематикОШ`) i Latinicu (`MatematikOS`)**, kao i za **Svetlu i Tamnu temu** i **offline PWA** rad.

- Live adresa (GitHub Pages): https://milosprofessor.github.io/matematikos/

---

## Status razreda

- **5. razred — Kompletan:** 5 oblasti, 59 lekcija i priprema za pismene zadatke, 1.272 varijante zadataka u Pametnom vežbanju, 6 interaktivnih laboratorija, 5 pismenih testova (Grupa A i B), PowerPoint studio (`.pptx`), Rad u svesci, Podsetnik formula, Takmičarski kutak (15 zadataka) i Izveštaj napretka.
- **6. razred — Aktivno (Faze 1–3 završene: Celi brojevi, Trougao i Racionalni brojevi):** 28 lekcija + pripreme za 1. i 2. pismeni sa 9-slajdnim prezentacijama, 420 varijanti Pametnog vežbanja, 3 interaktivne laboratorije (*Brojevna prava celih brojeva*, *Interaktivni trougao* i *Laboratorija racionalnih brojeva*), Inicijalni test i 3 završna pismena testa (Grupa A i B · po 100 poena). Sledi Faza 4 (Četvorougao i preslikavanja).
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
