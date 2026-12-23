# MatematikOS (МатематикОШ) — Interaktivna matematika za osnovnu školu (5–8. razred)

**MatematikOS / МатематикОШ** je besplatna, 100% statička web platforma za učenje i vežbanje matematike u starijim razredima osnovne škole (5–8. razred) na srpskom jeziku, sa potpunom podrškom za **Ćirilicu (`МатематикОШ`) i Latinicu (`MatematikOS`)**, kao i za **Svetlu i Tamnu temu** i **offline PWA** rad.

- Live adresa (GitHub Pages): https://milosprofessor.github.io/matematikos/

---

## Status razreda

- **5. razred — Kompletan:** 5 oblasti, 59 lekcija i priprema za pismene zadatke, 1.272 varijante zadataka u Pametnom vežbanju, 6 interaktivnih laboratorija, 5 pismenih testova (Grupa A i B), PowerPoint studio (`.pptx`), Rad u svesci, Podsetnik formula, Takmičarski kutak (15 zadataka) i Izveštaj napretka.
- **6. razred — Kompletan (Faze 1–6 završene):** 6 oblasti, 48 lekcija + pripreme za 1.–4. pismeni sa 9-slajdnim prezentacijama i `.pptx` izvozom, 720 varijanti Pametnog vežbanja, 6 interaktivnih laboratorija, Inicijalni test i 6 završnih pismenih testova (Grupa A i B · po 100 poena), Podsetnik svih formula (A4 štampa), Takmičarski kutak (15 autorskih zadataka), globalna pretraga (`Ctrl+K`) i objedinjeni Izveštaj napretka.
- **7. razred — Kompletan (Faze 1–6 završene):** 6 oblasti (*Realni brojevi*, *Pitagorina teorema*, *Stepeni i standardni zapis*, *Mnogougao*, *Polinomi*, *Krug, rotacija i obrada podataka*), 44 lekcije + pripreme za 1.–4. pismeni sa 9-slajdnim prezentacijama i `.pptx` izvozom, 660 varijanti Pametnog vežbanja, 6 interaktivnih laboratorija, Inicijalni test i 6 završnih testova (Grupa A i B · po 100 poena), Podsetnik svih formula, Takmičarski kutak (15 zadataka) i Izveštaj napretka.
- **8. razred — Kompletan (Faze 1–6 završene):** 6 oblasti (*Sličnost i Talesova teorema*, *Linearne jednačine, nejednačine i funkcija*, *Sistemi linearnih jednačina*, *Prostor, prizma i piramida*, *Obrtna tela*, *Završni ispit — Mala matura*), 40 lekcija + pripreme za 1.–4. pismeni sa 9-slajdnim prezentacijama i `.pptx` izvozom, 600 varijanti Pametnog vežbanja, 6 interaktivnih laboratorija (uključujući Maturski trenažer), Inicijalni test, 5 završnih testova oblasti i **Probni završni ispit — Mala matura** (Komplet A i B · 100p / 20 bodova), Podsetnik svih formula (40 lekcija), Takmičarski kutak (15 zadataka) i objedinjeni Izveštaj napretka (A4 + JSON kopija za sva 4 razreda 5–8.).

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
