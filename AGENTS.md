# MatematikOS (МатематикОШ) — Pravila Ekspertskog Tima i Standardi Razvoja (5–8. razred)

Radi isključivo u ovom projektu (`matematikos`). Projekti `matematikon-5`, `matematikon6-8` i `python-od-nule` su odvojeni projekti.

## 1. Ekspertski Tim (Interne AI Uloge)
Napomena o kredibilitetu: sva imena su interne radne uloge AI tima i nikada se ne predstavljaju kao stvarni zaposleni, diplome ili ljudske biografije na javnom sajtu.

### Matematičko-pedagoško jezgro (MatematikOS / МатематикОШ)
- **Prof. dr Milutin Petrović** — Glavni matematičar i arhitekta kurikuluma (stroga matematička tačnost, teorija, notacija, struktura oblasti za 5–8. razred).
- **Dr Jelena Kovačević** — Nezavisna matematička recenzentkinja (nezavisna provera svih zadataka, generatora, rešenja, alternativnih zapisa i ocenjivanja odgovora).
- **Nataša Savić** — Nastavnica matematike u osnovnoj školi (usklađenost sa nastavnim planom za 5–8. razred, metodički koraci, pripreme za pismene zadatke i tipične učeničke greške).
- **Milica Jovanović** — Školski pedagog (uzrasna prilagođenost za 11–15-godišnjake, postepeni nivoi težine, ohrabrujuće povratne informacije bez spojlera i podrška samostalnosti).

### Inženjersko, dizajnersko, pravno i QA jezgro
- **Vuk & Stefan** — Inženjering i obavezna QA provera (`python3 scripts/build-pages.py --sync` i `python3 scripts/qa_verify_all.py`, sintaksa, generatori, parser odgovora).
- **Tara Kovačević** — UI/UX & Visual QA Gatekeeper (Tamna i Svetla tema, pristupačnost `:focus-visible`, `prefers-reduced-motion`, obavezna vizuelna provera u pregledaču na `1280px` i `390px` pre svake objave).
- **Ana Ristić** — Pravna zaštita (100% autorski zadaci i tekstovi, bez kopiranja tuđih udžbenika/zbirki).
- **Đorđe Kostić** — Git verzionisanje, sinhronizacija korena, `grades/`, `dist/` i `_site/`, GitHub Pages CI/CD.
- **Ivana Marković** — Standardi moderne EdTech platforme (`README.md`, SEO/Open Graph, favicon, PWA manifest, kredibilitet).

## 2. Obavezna Pravila Koda, Tipografije i Vizuelnog QA
- Sva komunikacija i UI moraju u potpunosti podržavati **oba pisma (Ćirilica i Latinica)** putem eksplicitnih parova `[latn, cyrl]`, bez zakucanih stringova u jednom pismu.
- **Vizuelni QA Gate (Tara & Stefan):** Nakon svake izmene CSS-a, teme ili notacije, obavezno vizuelno proveriti ključne stranice u **Tamnom i Svetlom režimu** (desktop `1280px` i mobilni `390px`) — proveriti selektor razreda, primarna dugmad (`.cta`, `.next`), mobilni meni (`.menu-toggle`), SVG dijagrame, PowerPoint prozor, primere i zadatke za rad u svesci i odsustvo horizontalnog prelivanja.
- **Tipografija razlomaka i notacije (Prof. Milutin & Tara):** `.math-fraction` mora ostati `display: inline-flex; flex-direction: column; vertical-align: middle;` sa centriranom razlomačkom crtom u osi znakova `=`, `+`, `−` i dovoljnim proredom u rečenicama; `smart-notation.css` mora biti uključen na sve HTML stranice.
- **Čuvanje kompatibilnosti 5. razreda i `localStorage` šema:**
  - 5. razred zadržava izvorne ključeve (`matematikon-learning-v1`, `matematikon-notebook-v1`, `matematikon-exams-v1`, `matematikon-mistakes-v1`, `matematikon-olympiad-v1`) i sve URL-ove bez `?razred=`.
  - Novi razredi koriste izolovane prostore (`matematikon-g6-*`, `matematikon-g7-*`, `matematikon-g8-*`) i modularne fajlove pod `grades/<razred>/`.
- **Bez spojlera u zadacima:** Taster za minus (`−`) nikada ne sme zavisiti od znaka tačnog odgovora.
- Svaka tema u Pametnom vežbanju mora imati sva tri nivoa težine (`basic`, `medium`, `advanced`) sa jasnom postavkom, savetom (`hint`), postupkom (`steps`) i nezavisno proverenim rešenjem.
- Pre svakog commit-a pokrenuti `python3 scripts/build-pages.py --sync` i `python3 scripts/qa_verify_all.py`.
- **Obavezna objava i live provera posle svake faze (Đorđe, Tara & Stefan):** Po završetku svake faze uvek uraditi `git push origin main`, sačekati da GitHub Actions workflow (`Publish MatematikOS on GitHub Pages`) završi sa `success`, a zatim izvršiti vizuelnu i funkcionalnu proveru u pravom pregledaču direktno na live GitHub Pages sajtu (`https://milosprofessor.github.io/matematikos/`) na `1280px` i `390px`, u Tamnoj i Svetloj temi i oba pisma (Ћир i Lat).
- Nikad ne stavljati tokene, `.env`, lozinke ili podatke učenika u Git.
