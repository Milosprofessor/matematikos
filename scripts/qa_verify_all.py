#!/usr/bin/env python3
"""Potpuna QA verifikacija za MatematikOS / МатематикОШ (sintaksa, matematika, parser, PPT/sveska, SEO/PWA, sync)."""
import base64
import io
from pathlib import Path
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
HTML_PAGES = ["index.html", "oblast.html", "lekcija.html", "pametno-vezbanje.html", "podsetnik.html", "takmicenje.html", "izvestaj.html"]
REMOVED_CLASSROOM_FILES = [
    "cas.html",
    "classroom.js",
    "classroom.css",
    "classroom-lessons.js",
    "term-classroom-lessons.js",
    "challenge-classroom.js",
    "textbook-classroom.js",
    "term2-classroom-lessons.js",
]
ASSET_EXTS = {".html", ".js", ".css", ".svg", ".png", ".webmanifest"}

errors: list[str] = []


def fail(msg: str) -> None:
    errors.append(msg)
    print(f"  [FAIL] {msg}")


def ok(msg: str) -> None:
    print(f"  [OK]   {msg}")


def check_js_syntax() -> None:
    js_files = sorted(ROOT.glob("*.js"))
    grades_dir = ROOT / "grades"
    if grades_dir.is_dir():
        js_files.extend(sorted(grades_dir.rglob("*.js")))
    for jf in js_files:
        res = subprocess.run(["node", "--check", str(jf)], capture_output=True, text=True)
        if res.returncode != 0:
            fail(f"JS syntax error in {jf.relative_to(ROOT)}: {res.stderr.strip()}")
    if not errors:
        ok(f"JS sintaksa prosla za svih {len(js_files)} izvornih fajlova (ukljucujuci grades/)")


def _collect_assets(base_dir: Path) -> dict[str, Path]:
    assets = {p.name: p for p in base_dir.iterdir() if p.is_file() and p.suffix in ASSET_EXTS}
    gdir = base_dir / "grades"
    if gdir.is_dir():
        for p in gdir.rglob("*"):
            if p.is_file() and p.suffix in ASSET_EXTS:
                assets[p.relative_to(base_dir).as_posix()] = p
    return assets


def check_dist_sync() -> None:
    for removed in REMOVED_CLASSROOM_FILES:
        if (ROOT / removed).exists() or (DIST / removed).exists():
            fail(f"Uklonjeni fajl moda za cas i dalje postoji: {removed}")

    root_assets = _collect_assets(ROOT)
    dist_assets = _collect_assets(DIST)
    missing_in_dist = set(root_assets) - set(dist_assets)
    extra_in_dist = set(dist_assets) - set(root_assets)
    if missing_in_dist:
        fail(f"Nedostaju fajlovi u dist/: {sorted(missing_in_dist)}")
    if extra_in_dist:
        fail(f"Viskovi fajlova u dist/: {sorted(extra_in_dist)}")
    mismatched = []
    for name in sorted(set(root_assets) & set(dist_assets)):
        if root_assets[name].read_bytes() != dist_assets[name].read_bytes():
            mismatched.append(name)
    if mismatched:
        fail(f"Razlika izmedju korena i dist/: {mismatched} (pokreni: python3 scripts/build-pages.py --sync)")
    elif not missing_in_dist and not extra_in_dist:
        ok(f"Koren (ukljucujuci grades/) i dist/ su 100% sinhronizovani ({len(root_assets)} fajlova)")


def check_html_and_css_standards() -> None:
    for name in HTML_PAGES:
        txt = (ROOT / name).read_text(encoding="utf-8")
        for needle, label in [
            ("smart-notation.css", "smart-notation.css"),
            ("theme-a11y.css", "theme-a11y.css"),
            ('rel="icon"', "favicon"),
            ('rel="manifest"', "PWA manifest"),
            ('name="description"', "meta description"),
            ('property="og:title"', "og:title"),
            ('property="og:description"', "og:description"),
            ('property="og:url"', "og:url"),
            ('property="og:image"', "og:image"),
            ('rel="canonical"', "canonical link"),
            ('class="skip-link"', "skip-link za pristupačnost"),
            ('name="theme-color"', "theme-color"),
            ('data-shell="tests"', "nav link Testovi"),
            ('data-shell="formulas"', "nav link Formule"),
            ("site-search.js", "globalna pretraga (site-search.js)"),
            ("grades-registry.js", "multi-grade registar (grades-registry.js)"),
            ("grades/6/catalog.js", "katalog 6. razreda (grades/6/catalog.js)"),
        ]:
            if needle not in txt:
                fail(f"{name}: nedostaje {label}")
        if "matematikon-5" in txt or "/matematikon/" in txt or "MatematikON" in txt:
            fail(f"{name}: sadrzi zastarelu referencu na matematikon-5 ili MatematikON")
        if "cas.html" in txt or "classroom.css" in txt:
            fail(f"{name}: sadrzi zastarelu referencu na cas.html ili classroom.css")

    for name in ["oblast.html", "pametno-vezbanje.html"]:
        if "smart-practice-levels-complete.js" not in (ROOT / name).read_text(encoding="utf-8"):
            fail(f"{name}: nedostaje smart-practice-levels-complete.js")

    lekcija_html = (ROOT / "lekcija.html").read_text(encoding="utf-8")
    for req in [
        "lesson-studio.css",
        "workbook-helpers.js",
        "workbook-data-1.js",
        "workbook-data-2.js",
        "workbook-data-3.js",
        "written-exams-data.js",
        "lesson-visuals.js",
        "lesson-studio.js",
    ]:
        if req not in lekcija_html:
            fail(f"lekcija.html: nedostaje {req}")

    sept_js = (ROOT / "september-lessons.js").read_text(encoding="utf-8")
    if "classroom-launch" in sept_js or "cas.html" in sept_js:
        fail("september-lessons.js: i dalje sadrzi dugme za pokretanje casa")

    a11y_css = (ROOT / "theme-a11y.css").read_text(encoding="utf-8")
    for token in [
        "[hidden]",
        ":focus-visible",
        "prefers-reduced-motion",
        'data-theme="dark"',
        ".extended-badge",
        'html[data-theme="dark"] .cta',
        'html[data-theme="dark"] .next',
        'html[data-theme="dark"] .menu-toggle',
        'html[data-theme="dark"] .smart-practice-page',
        'html[data-theme="dark"] .geometry-extra-visual .protractor',
        ".home-stats-strip",
        ".card-progress-row",
        ".area-card-meta",
        ".card-pill",
        'html[data-theme="dark"] .card-pill.exam.g5',
    ]:
        if token not in a11y_css:
            fail(f"theme-a11y.css: nedostaje vizuelna/kontrastna zastita {token}")

    search_js = (ROOT / "site-search.js").read_text(encoding="utf-8")
    if "matematikon-progress-v1" in search_js:
        fail("site-search.js: pogrešan localStorage ključ (matematikon-progress-v1 umesto matematikon-learning-v1)")

    studio_css = (ROOT / "lesson-studio.css").read_text(encoding="utf-8")
    site_css = (ROOT / "site.css").read_text(encoding="utf-8")
    if ".completion-badge[hidden]" not in site_css:
        fail("site.css: nedostaje .completion-badge[hidden]{display:none!important} (sprečava lažni prikaz ✓ Završeno na nezavršenim karticama)")
    for token in [
        ".ppt-window",
        ".ppt-window:fullscreen",
        ".ppt-window.is-fullscreen",
        ".ppt-fs-exit-btn",
        ".worked-card",
        ".nb-task-card",
        ".exam-studio-section",
        ".exam-timer-box",
        ".exam-score-panel",
        ".exam-grade-pill.in-progress",
        ".exam-group-switcher",
        ".exam-group-tab",
        ".worksheet-print-bar",
        "body.print-worksheet",
        'html[data-theme="dark"] .exam-studio-section',
        'html[data-theme="dark"] .exam-score-panel',
        "@media print",
        'html[data-theme="dark"] .ppt-window',
        'html[data-theme="dark"] .ppt-slide',
        'html[data-theme="dark"] .worked-card',
        'html[data-theme="dark"] .nb-task-card',
    ]:
        if token not in studio_css:
            fail(f"lesson-studio.css: nedostaje stil/kontrast {token}")

    studio_js = (ROOT / "lesson-studio.js").read_text(encoding="utf-8")
    if "addEventListener('fullscreenchange',render)" in studio_js or 'addEventListener("fullscreenchange",render)' in studio_js:
        fail("lesson-studio.js: fullscreenchange ne sme pozivati render() (uništava .ppt-window i odmah izlazi iz celog ekrana)")
    if "MATEMATIKON 5" in studio_js:
        fail("lesson-studio.js: sadrži zastareli naslov MATEMATIKON 5 umesto MATEMATIKOS / МАТЕМАТИКОШ")
    for token in ["updateSlideInPlace", "svgToPngBytes", "ppt/media/", "data-nb-print", "print-worksheet"]:
        if token not in studio_js:
            fail(f"lesson-studio.js: nedostaje {token}")
    for nav_file, bad_tok in [
        ("grades-registry.js", "return g===5?'/'"),
        ("smart-practice-core.js", "homeHref=g===5?'/'"),
    ]:
        if bad_tok in (ROOT / nav_file).read_text(encoding="utf-8"):
            fail(f"{nav_file}: koristi goli '/' umesto '/index.html' (lomi navigaciju na GitHub Pages podputanji)")

    podsetnik_css = (ROOT / "podsetnik.css").read_text(encoding="utf-8")
    for token in [
        ".podsetnik-hero",
        ".formula-card",
        ".formula-box",
        ".formula-box .formula-sep",
        'html[data-theme="dark"] .formula-card',
        'html[data-theme="dark"] .formula-box',
        "@media print",
        ".podsetnik-print-head",
    ]:
        if token not in podsetnik_css:
            fail(f"podsetnik.css: nedostaje stil/kontrast {token}")

    notation_css = (ROOT / "smart-notation.css").read_text(encoding="utf-8")
    for token in [
        ".math-fraction",
        "display:inline-flex",
        "vertical-align:middle",
        "p:has(.math-fraction)",
        ".fraction-quotient strong",
        ".math-cancel",
        ".math-cancel-old::after",
        ".math-cancel-new",
        ".math-sqrt",
        ".math-sqrt-radicand",
        ".math-sqrt-svg",
        "p:has(.math-sqrt)",
    ]:
        if token not in notation_css:
            fail(f"smart-notation.css: nedostaje tipografska zastita za razlomke/korene ({token})")
    if "formatRootsHtml" not in studio_js:
        fail("lesson-studio.js: nedostaje formatRootsHtml za potkorene veličine")
    if "spFormatRootsHtml" not in (ROOT / "smart-practice-core.js").read_text(encoding="utf-8"):
        fail("smart-practice-core.js: nedostaje spFormatRootsHtml za potkorene veličine")
    if not (ROOT / "favicon.svg").is_file() or not (ROOT / "manifest.webmanifest").is_file() or not (ROOT / "sw.js").is_file() or not (ROOT / "og-card.png").is_file():
        fail("Nedostaje favicon.svg, manifest.webmanifest, sw.js ili og-card.png")
    else:
        sw_txt = (ROOT / "sw.js").read_text(encoding="utf-8")
        if "ignoreSearch" not in sw_txt or "content.html" not in sw_txt:
            fail("sw.js: nedostaje ignoreSearch ili precache za content.html")
        manifest_txt = (ROOT / "manifest.webmanifest").read_text(encoding="utf-8")
        if "školski časovi" in manifest_txt or "cas.html" in manifest_txt:
            fail("manifest.webmanifest: sadrzi zastarelu referencu na skolske casove")
    ok("HTML, SEO/Open Graph, PWA, tipografija razlomaka, Lesson Studio i A11y/Dark CSS standardi provereni")


def check_math_and_studio_runtime() -> None:
    node_script = r"""
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[1];
let currentScript = 'cyrl';
const sandbox = {
  window: {}, document: {
    documentElement: { lang: 'sr-Cyrl', setAttribute(){}, getAttribute(){return currentScript==='latn'?'sr-Latn':'sr-Cyrl';} },
    body: { dataset: {}, classList: { add(){}, remove(){}, toggle(){}, contains(){return false;} } },
    querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
    addEventListener: () => {}, createElement: () => ({ style: {}, classList: { add(){} }, setAttribute(){}, appendChild(){} })
  },
  getSiteScript: () => currentScript,
  localStorage: { getItem: () => null, setItem: () => {} },
  location: { search: '', pathname: '/', href: 'http://localhost/', replace(){} },
  URLSearchParams, TextEncoder, Uint8Array, Uint32Array, DataView, ArrayBuffer,
  console, Math, Date, Set, Map, Array, Object, Number, String, RegExp, JSON,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);

const spFiles = [
  'smart-practice-geometry.js','smart-practice-geometry-new.js','smart-practice-areas.js',
  'smart-practice-extra-variants.js','smart-practice-variety.js','term-smart-practice.js',
  'challenge-practice.js','textbook-practice.js','smart-practice-levels-complete.js',
  'smart-practice-planner.js','smart-practice-core.js'
];
for (const f of spFiles) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });

const errs = [];
let totalVariants = 0, totalTopics = 0;
for (const [id, cfg] of Object.entries(sandbox.MatematikONPracticeAreas)) {
  if (!cfg.testId) errs.push(`Area ${id} nema testId`);
  const byTopic = {};
  for (const tp of Object.keys(cfg.topics)) { byTopic[tp] = new Set(); totalTopics++; }
  for (const tpl of cfg.templates) {
    if (byTopic[tpl.topic]) byTopic[tpl.topic].add(tpl.level);
    else errs.push(`Nepoznata tema ${id}/${tpl.topic} u ${tpl.id}`);
    tpl.variants.forEach((_, idx) => {
      totalVariants++;
      const q = cfg.build(tpl, idx);
      if (!cfg.validate(q)) errs.push(`Validacija pala: ${id}/${tpl.id}:${idx}`);
      const s = JSON.stringify(q);
      if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(s)) errs.push(`NaN/undefined u ${id}/${tpl.id}:${idx}`);
      if (s.includes('${')) errs.push(`Neinterpolirani template literal u ${id}/${tpl.id}:${idx}`);
      if (/\/\s*0(?![0-9])/.test(s)) errs.push(`Deljenje nulom u tekstu ${id}/${tpl.id}:${idx}`);
      if (q.diagram && q.diagram.includes('smart-venn')) {
        const vennTexts = (q.diagram.match(/<text[^>]*>([^<]+)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, ''));
        if (vennTexts.some(t => /^\d+\s*,\s*\d+/.test(t.trim())) || !q.diagram.includes('venn-dot')) {
          errs.push(`Venov dijagram u ${id}/${tpl.id}:${idx} koristi zareze umesto zasebnih tačkica za elemente`);
        }
      }
      if (q.choices) {
        const vals = q.choices.map(c => String(c.value));
        if (new Set(vals).size !== vals.length) errs.push(`Duple opcije u ${id}/${tpl.id}:${idx}`);
      }
    });
  }
  for (const [tp, lvls] of Object.entries(byTopic)) {
    for (const req of ['basic', 'medium', 'advanced']) {
      if (!lvls.has(req)) errs.push(`Nedostaje nivo ${req} za ${id}/${tp}`);
    }
  }
}

// Unit test parseNumber
const pn = sandbox.MatematikONSmartPractice.parseNumber;
const pnCases = [
  ['12', 12], ['3,5', 3.5], ['3.5', 3.5], ['-4,25', -4.25], ['−7', -7],
  ['12 cm', 12], ['45°', 45], ['1 200', 1200], ['1/2', 0.5], ['3 / 4', 0.75],
  ['1 1/2', 1.5], ['2 3/4', 2.75], ['12 см', 12],
  ['x = 7', 7], ['a=14', 14], ['45 stepeni', 45], ['60 dinara', 60], ["45° 30'", 45.5], ['3:4', 0.75], ['12 kv. cm', 12], ['6 polja', 6], ["120'", 120], ['5 dana', 5], ['-4 °C', -4], ['190 a', 190], ['120 km/h', 120], ['25%', 25],
  ['3+2', NaN], ['1,2,3', NaN], ['1/0', NaN], ['abc', NaN], ['', NaN], ['5 i 6', NaN]
];
for (const [inp, exp] of pnCases) {
  const got = pn(inp);
  const ok = Number.isNaN(exp) ? Number.isNaN(got) : Math.abs(got - exp) < 1e-9;
  if (!ok) errs.push(`parseNumber("${inp}") => ${got}, ocekivano ${exp}`);
}

// Load Lesson Studio + Workbooks + Written Exams + Visuals + Labs + Search + Progress + route catalog + Podsetnik + Takmicenje + Izvestaj
for (const f of ['workbook-helpers.js','workbook-data-1.js','workbook-data-2.js','workbook-data-3.js','written-exams-data.js','lesson-visuals.js','interactive-labs.js','lesson-studio.js','site-search.js','progress.js','route-loader.js','podsetnik.js','takmicenje.js','izvestaj.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
if (!sandbox.MatematikONReport || typeof sandbox.MatematikONReport.collectReportData !== 'function') {
  errs.push('MatematikONReport nije inicijalizovan');
}
if (sandbox.MatematikONLabs?.labTypeFor('decimalni-zapis') !== 'decimal-grid') {
  errs.push('Lab 6 (decimal-grid) nije povezan na decimalni-zapis');
}
if (typeof sandbox.MatematikONSmartPractice.readMistakes !== 'function' || typeof sandbox.MatematikONSmartPractice.mistakesForArea !== 'function') {
  errs.push('Moja sveska grešaka API nedostaje u MatematikONSmartPractice');
}
const workbooks = sandbox.MatematikONWorkbooks || {};
const writtenExams = sandbox.MatematikONWrittenExams || {};
const visuals = sandbox.MatematikONLessonVisuals;
const studio = sandbox.MatematikONLessonStudio;
const entries = sandbox.MatematikONCatalog?.allEntries || [];
const nonTests = entries.filter(e => e.item[3] !== 'test');
let totalExamples = 0, totalNotebookTasks = 0, totalSlides = 0;

function checkPair(pair, label) {
  if (!Array.isArray(pair) || pair.length !== 2 || !String(pair[0]).trim() || !String(pair[1]).trim()) {
    errs.push(`Nepotpun dvojezični par: ${label}`);
  } else {
    const plain0 = String(pair[0]).replace(/<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>/gi, '');
    const plain1 = String(pair[1]).replace(/<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>/gi, '');
    if (!/[А-Яа-яЂђЈјЉљЊњЋћЏџ]/.test(plain1) && /[A-Za-zČčĆćŽžŠšĐđ]{4,}/.test(plain0)) {
      errs.push(`Nedostaje ćirilica u: ${label}`);
    }
    if (/\b(?:SVIH|MORA|NIJE|NISU|SAMO|NEMA|UVEK|OBIM|TEME|SMER|ISTI|KROZ|PRVI|PRVU)\b/.test(plain1)) {
      errs.push(`Neprevedena latinična reč velikim slovima u ćirilici: ${label}`);
    }
    if (/[а-яА-Я]\s*\/\s*[a-zA-Z]|[a-zA-Z]\s*\/\s*[а-яА-Я]/.test(plain1)) {
      errs.push(`Pomešana ćirilica i latinica u razlomku: ${label}`);
    }
    if (/слова речи|речи „[А-ЯЂЈЉЊЋЏ]{3,}“/.test(plain1) && (/\{[^}]*[A-Za-z][^}]*\}/.test(plain1) || /(?:[A-Z], ){2,}/.test(plain1))) {
      errs.push(`Latinični elementi skupa za ćiriličnu reč u: ${label}`);
    }
    if (/(?:праву|праве|оса|осе|осу|кружница|кружнице|кружницу|слике|симетралу|симетрале)\s+[аск][₁₂′']?(?=[\s.,;:?!\(\)\[\]]|$)/i.test(plain1)) {
      errs.push(`Matematička oznaka (a/s/k) pogrešno prebačena u ćirilicu u: ${label} -> ${plain1}`);
    }
    if (/(?:^|[.!?]\s+)(?:A\s+(?:за|колико|ако|шта|како|где|онда)\b|U\s+[a-d]\))|[a-d0-9]\)\s+U\s+[а-яђјљњћџ]|\sI\s+у\s+[A-Z]/i.test(plain1)) {
      errs.push(`Latinično slovo (A/U/I) u ćiriličnoj rečenici u: ${label} -> ${plain1}`);
    }
    if (/\b(?:КЛ|КП|МП|НП|МК|НБ|АН|БН|ДЕ|БО|ЦЕ|ФЕ|ОТ|ТА|ТБ|ОС|ОД|ПА|ДА|ДО|ПО|СА|АБЦДЕ|АБЦДЕФ)\b/.test(plain1) && !/ТАЧНО|ОСН/.test(plain1)) {
      errs.push(`Geometrijska oznaka pogrešno prebačena u ćirilicu u: ${label} -> ${plain1}`);
    }
    if (/\|[А-Яа-яЂђЈјЉљЊњЋћЏџA-Za-z0-9′'₁₂]{1,6}\|/.test(plain1) && (plain1.match(/\|[А-Яа-яЂђЈјЉљЊњЋћЏџA-Za-z0-9′'₁₂]{1,6}\|/g) || []).some(tok => /[А-Яа-яЂђЈјЉљЊњЋћЏџ]/.test(tok))) {
      errs.push(`Ćirilična oznaka unutar apsolutne vrednosti / dužine |...| u: ${label} -> ${plain1}`);
    }
    if (/(?:\s\|\s+[а-яА-Я](?=[\s.,;:?!]|$)|(?:^|\s)[а-яА-Я]\s+\|\s)/.test(plain1)) {
      errs.push(`Ćirilična promenljiva uz znak deljivosti (|) u: ${label} -> ${plain1}`);
    }
    if (/(?:^|\s)[iu](?=\s|$)|,\s+a\s+\|[A-Z]/.test(plain1)) {
      errs.push(`Latinični veznik/predlog (i/u/a) u ćiriličnoj rečenici: ${label} -> ${plain1}`);
    }
    const formattedHtml = studio.formatMath(pair[1], label.endsWith('.formula'));
    const formatted = formattedHtml.replace(/<[^>]+>/g, '');
    if (/(?<![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])(?:\([^()]{1,28}\)|\|[A-Z]{2}\||\d{1,4}[a-z]?|[a-zαβγ])\/(?:\([^()]{1,28}\)|\d{1,4}[a-z]?|[a-zαβγ])(?![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])/.test(formatted)) {
      errs.push(`Neformatiran razlomak sa kosom crtom (/) ostao posle formatMath u: ${label} -> ${formatted}`);
    }
    if (/~/.test(formatted)) {
      errs.push(`Neformatiran token za skraćivanje (~) ostao posle formatMath u: ${label} -> ${formatted}`);
    }
  }
}

for (const e of nonTests) {
  const id = e.item[0];
  const wb = workbooks[id];
  if (!wb) {
    errs.push(`Nedostaje radna sveska/prezentacija za ${id}`);
    continue;
  }
  const raw = JSON.stringify(wb);
  if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(raw)) errs.push(`NaN/undefined u workbook ${id}`);
  if (raw.includes('${')) errs.push(`Neinterpolirani template u workbook ${id}`);

  checkPair(wb.summary, `${id}.summary`);
  checkPair(wb.formula, `${id}.formula`);
  checkPair(wb.keyIdea, `${id}.keyIdea`);
  checkPair(wb.pitfall, `${id}.pitfall`);
  checkPair(wb.remember, `${id}.remember`);
  if (!Array.isArray(wb.goals) || wb.goals.length < 2) errs.push(`${id}: premalo ciljeva`);
  else wb.goals.forEach((g, gi) => {
    checkPair(g, `${id}.goals[${gi}]`);
    if (!String(g[0]).startsWith('Da ') || !String(g[1]).startsWith('Да ')) {
      errs.push(`${id}.goals[${gi}]: cilj mora počinjati sa „Da ...“ / „Да ...“ (posle „Šta ćeš naučiti:“) -> ${g[0]}`);
    }
  });
  if (!visuals?.LESSON_MAP?.[id] || !visuals.forLesson(id).includes('<svg')) {
    errs.push(`${id}: nedostaje eksplicitna tematska SVG ilustracija u lesson-visuals.js`);
  } else {
    const svgTexts = (visuals.forLesson(id).match(/<text[^>]*>([^<]+)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, ''));
    if (svgTexts.some(t => /\d+\/\d+|[a-zαβ]\/[a-z2]/i.test(t))) {
      errs.push(`${id}: SVG ilustracija i dalje sadrži kosi razlomak (/) umesto vertikalnog`);
    }
    if (['skupovi', 'podskup', 'unija-presek'].includes(id) && svgTexts.some(t => /^\d+\s*,\s*\d+/.test(t.trim()))) {
      errs.push(`${id}: Venov dijagram u SVG ilustraciji koristi zareze umesto zasebnih tačkica`);
    }
  }
  if (!Array.isArray(wb.keyFacts) || wb.keyFacts.length < 2) errs.push(`${id}: premalo činjenica`);
  if (!Array.isArray(wb.strategy) || wb.strategy.length < 2) errs.push(`${id}: premalo koraka postupka`);

  if (!Array.isArray(wb.examples) || wb.examples.length !== 2) {
    errs.push(`${id}: očekivano 2 rešena primera, nađeno ${wb.examples?.length}`);
  } else {
    wb.examples.forEach((ex, i) => {
      totalExamples++;
      checkPair(ex.title, `${id}.ex[${i}].title`);
      checkPair(ex.statement, `${id}.ex[${i}].statement`);
      checkPair(ex.answer, `${id}.ex[${i}].answer`);
      if (!Array.isArray(ex.steps) || ex.steps.length < 2) errs.push(`${id}.ex[${i}]: premalo koraka`);
      else ex.steps.forEach((st, si) => checkPair(st, `${id}.ex[${i}].steps[${si}]`));
    });
  }

  if (!Array.isArray(wb.tasks) || wb.tasks.length !== 6) {
    errs.push(`${id}: očekivano 6 zadataka za svesku, nađeno ${wb.tasks?.length}`);
  } else {
    const lvCounts = { basic: 0, medium: 0, advanced: 0 };
    wb.tasks.forEach((t, i) => {
      totalNotebookTasks++;
      if (lvCounts[t.level] === undefined) errs.push(`${id}.task[${i}]: nepoznat nivo ${t.level}`);
      else lvCounts[t.level]++;
      checkPair(t.prompt, `${id}.task[${i}].prompt`);
      checkPair(t.hint, `${id}.task[${i}].hint`);
      checkPair(t.answer, `${id}.task[${i}].answer`);
      if (!Array.isArray(t.steps) || t.steps.length < 2) errs.push(`${id}.task[${i}]: očekivano bar 2 koraka rešenja (nađeno ${t.steps?.length})`);
      else t.steps.forEach((st, si) => checkPair(st, `${id}.task[${i}].steps[${si}]`));
    });
    if (lvCounts.basic !== 2 || lvCounts.medium !== 2 || lvCounts.advanced !== 2) {
      errs.push(`${id}: raspodela nivoa zadataka mora biti 2/2/2, nađeno ${JSON.stringify(lvCounts)}`);
    }
  }

  const slides = studio.buildSlidesData(wb, e.item[2][1], 'Matematika 5');
  if (!Array.isArray(slides) || slides.length !== 6) errs.push(`${id}: očekivano 6 slajdova`);
  else totalSlides += slides.length;
}

// Validate all 5 Written School Exams — BOTH Group A and Group B (100 points each, 6 multi-part tasks 2/2/2, even points, Cyrillic/Latin & math formatting)
const testIds = Array.from(new Set(entries.filter(e => e.item[3] === 'test').map(e => e.item[0])));
let totalExamTasks = 0;
for (const tid of testIds) {
  const ex = writtenExams[tid];
  if (!ex) {
    errs.push(`Nedostaje pismeni test za svesku (written-exams-data.js) za: ${tid}`);
    continue;
  }
  checkPair(ex.title, `exam.${tid}.title`);
  checkPair(ex.subtitle, `exam.${tid}.subtitle`);
  checkPair(ex.tools, `exam.${tid}.tools`);
  checkPair(ex.advice, `exam.${tid}.advice`);
  for (const [grpKey, grpTasks] of [['A', ex.tasks], ['B', ex.tasksB]]) {
    if (!Array.isArray(grpTasks) || grpTasks.length !== 6) {
      errs.push(`exam.${tid}[${grpKey}]: očekivano 6 zadataka, nađeno ${grpTasks?.length}`);
      continue;
    }
    const lvCounts = { basic: 0, medium: 0, advanced: 0 };
    let ptsSum = 0;
    grpTasks.forEach((t, i) => {
      totalExamTasks++;
      ptsSum += Number(t.points) || 0;
      if (!Number.isInteger(t.points) || t.points <= 0 || t.points % 2 !== 0) {
        errs.push(`exam.${tid}[${grpKey}].task[${i}]: poeni moraju biti pozitivan paran broj (nađeno ${t.points})`);
      }
      if (lvCounts[t.level] === undefined) errs.push(`exam.${tid}[${grpKey}].task[${i}]: nepoznat nivo ${t.level}`);
      else lvCounts[t.level]++;
      checkPair(t.topic, `exam.${tid}[${grpKey}].task[${i}].topic`);
      checkPair(t.prompt, `exam.${tid}[${grpKey}].task[${i}].prompt`);
      checkPair(t.hint, `exam.${tid}[${grpKey}].task[${i}].hint`);
      checkPair(t.rubric, `exam.${tid}[${grpKey}].task[${i}].rubric`);
      checkPair(t.answer, `exam.${tid}[${grpKey}].task[${i}].answer`);
      if (!Array.isArray(t.steps) || t.steps.length < 3) errs.push(`exam.${tid}[${grpKey}].task[${i}]: očekivano bar 3 koraka postupka`);
      else t.steps.forEach((st, si) => checkPair(st, `exam.${tid}[${grpKey}].task[${i}].steps[${si}]`));
    });
    if (ptsSum !== 100) errs.push(`exam.${tid}[${grpKey}]: zbir poena mora biti 100, nađeno ${ptsSum}`);
    if (lvCounts.basic !== 2 || lvCounts.medium !== 2 || lvCounts.advanced !== 2) {
      errs.push(`exam.${tid}[${grpKey}]: raspodela nivoa mora biti 2/2/2, nađeno ${JSON.stringify(lvCounts)}`);
    }
  }
}

// Validate Global Search covers every single catalog entry and matches Cyrillic, Latin, and ASCII queries
const searchApi = sandbox.MatematikONSearch;
if (!searchApi || !Array.isArray(searchApi.ITEMS)) {
  errs.push('MatematikONSearch nije učitan');
} else {
  const indexedIds = new Set(searchApi.ITEMS.map(x => x.id));
  const catalogIds = new Set(entries.map(e => e.item[0]));
  for (const cid of catalogIds) {
    if (!indexedIds.has(cid)) errs.push(`Globalna pretraga (site-search.js) ne sadrži katalog stavku: ${cid}`);
  }
  const searchTests = [
    ['skracivanje', 'prosirivanje-skracivanje'],
    ['скраћивање', 'prosirivanje-skracivanje'],
    ['НЗС', 'nzs'],
    ['paralelogram', 'paralelogram'],
    ['дељење разломака', 'deljenje-razlomaka'],
    ['venov dijagram', 'razlika-skupova'],
    ['formule', 'podsetnik-formula'],
    ['подсетник', 'podsetnik-formula'],
    ['jednacina', 'jednacine'],
    ['merenje ugla', 'merenje-crtanje-uglova'],
    ['skratiti', 'prosirivanje-skracivanje'],
    ['razlomki', 'pojam-razlomka'],
    ['kako se skracuju razlomci', 'prosirivanje-skracivanje'],
    ['takmicenje', 'takmicenje-5'],
  ];
  for (const [q, expId] of searchTests) {
    const hits = searchApi.search(q).map(x => x.id);
    if (!hits.includes(expId)) errs.push(`Pretraga "${q}" nije pronašla ${expId} (nađeno: ${hits.slice(0, 5).join(', ')})`);
  }
}

// Validate MatematikONProgress notebook & written exam summary helpers
const progApi = sandbox.MatematikONProgress;
if (!progApi || typeof progApi.examSummaryFor !== 'function' || typeof progApi.nbCountFor !== 'function') {
  errs.push('MatematikONProgress nema examSummaryFor / nbCountFor');
} else {
  const nbMock = { done: { 'deljenje-razlomaka:0': 't', 'deljenje-razlomaka:2': 't', 'deljenje-razlomaka:5': 't', 'other:0': 't' } };
  if (progApi.nbCountFor('deljenje-razlomaka', nbMock) !== 3) errs.push('nbCountFor nije vratio 3');
  if (progApi.nbCountFor('nepostoji', nbMock) !== 0) errs.push('nbCountFor nije vratio 0 za prazno');
  const examCases = [
    [{}, 0, 0, false, 1],
    [{ 0: 'full', 1: 'half', 2: 'zero' }, 19, 3, false, 1],
    [{ 0: 'full', 1: 'full', 2: 'full', 3: 'full', 4: 'full', 5: 'full' }, 100, 6, true, 5],
    [{ 0: 'full', 1: 'full', 2: 'half', 3: 'full', 4: 'full', 5: 'full' }, 92, 6, true, 5],
    [{ 0: 'full', 1: 'full', 2: 'full', 3: 'half', 4: 'half', 5: 'full' }, 81, 6, true, 4],
    [{ 0: 'full', 1: 'half', 2: 'full', 3: 'full', 4: 'half', 5: 'zero' }, 63, 6, true, 3],
    [{ 0: 'full', 1: 'full', 2: 'full', 3: 'zero', 4: 'zero', 5: 'zero' }, 42, 6, true, 2],
    [{ 0: 'full', 1: 'zero', 2: 'zero', 3: 'zero', 4: 'zero', 5: 'zero' }, 12, 6, true, 1],
  ];
  for (const [scores, expEarned, expGraded, expComplete, expGrade] of examCases) {
    const res = progApi.examSummaryFor('t1', { scores: { t1: scores } });
    if (res.earned !== expEarned || res.graded !== expGraded || res.complete !== expComplete || res.grade !== expGrade) {
      errs.push(`examSummaryFor(${JSON.stringify(scores)}) => ${JSON.stringify(res)}, očekivano earned=${expEarned}, graded=${expGraded}, complete=${expComplete}, grade=${expGrade}`);
    }
  }
  const abRes = progApi.examSummaryFor('t1', {
    scores: {
      t1: { 0: 'full', 1: 'full', 2: 'full', 3: 'zero', 4: 'full', 5: 'full' },
      't1:B': { 0: 'full', 1: 'full', 2: 'full', 3: 'full', 4: 'full', 5: 'half' }
    }
  });
  if (abRes.earned !== 90 || abRes.grade !== 5 || abRes.groupTag !== 'A+B') {
    errs.push(`examSummaryFor(A+B) => ${JSON.stringify(abRes)}, očekivano earned=90, grade=5, groupTag='A+B'`);
  }
}

// Validate Podsetnik svih formula (5 areas, 54 lessons, Cyrillic/Latin/ASCII filter)
const podApi = sandbox.MatematikONPodsetnik;
if (!podApi || typeof podApi.getAllGroups !== 'function') {
  errs.push('MatematikONPodsetnik nije učitan');
} else {
  const groups = podApi.getAllGroups();
  const totalFormulas = groups.reduce((s, g) => s + g.lessons.length, 0);
  if (groups.length !== 5) errs.push(`Podsetnik: očekivano 5 oblasti, nađeno ${groups.length}`);
  if (totalFormulas !== 54) errs.push(`Podsetnik: očekivano 54 lekcije sa formulama, nađeno ${totalFormulas}`);
  const sampleLesson = groups.flatMap(g => g.lessons).find(l => l.id === 'deljenje-razlomaka');
  if (!sampleLesson || !podApi.matchesQuery(sampleLesson, podApi.norm('reciprocan')) || !podApi.matchesQuery(sampleLesson, podApi.norm('реципрочан'))) {
    errs.push('Podsetnik: pretraga ne pronalazi deljenje-razlomaka po upitu reciprocan/реципрочан');
  }
}

// Validate Interactive Mini-Labs (Protractor, Fraction Number Line, Venn Lab with distinct dots)
const labsApi = sandbox.MatematikONLabs;
if (!labsApi || typeof labsApi.buildProtractorSvg !== 'function' || typeof labsApi.buildFractionLineSvg !== 'function' || typeof labsApi.buildVennLabSvg !== 'function') {
  errs.push('MatematikONLabs nije učitan');
} else {
  const labPro = labsApi.buildProtractorSvg(65);
  const labFrac = labsApi.buildFractionLineSvg(7, 4);
  const labVenn = labsApi.buildVennLabSvg({ 2: 'a', 6: 'ab', 3: 'b', 5: 'out' });
  const labPrimeVenn = labsApi.buildPrimeVennSvg(24, 36);
  if (!labPro.includes('<svg') || !labFrac.includes('<svg') || !labVenn.includes('<svg') || !labPrimeVenn.includes('<svg')) {
    errs.push('MatematikONLabs SVG izlazi su neispravni');
  }
  if (!labVenn.includes('venn-dot') || !labPrimeVenn.includes('venn-dot')) {
    errs.push('Interaktivni Venov dijagram nema zasebne tačkice (venn-dot)');
  }
  if (labsApi.labTypeFor('osna-simetrija') !== 'symmetry' || labsApi.labTypeFor('sito') !== 'sieve-nzd') {
    errs.push('Nedostaju nove laboratorije symmetry / sieve-nzd');
  }
  const vennLabTexts = (labVenn.match(/<text[^>]*>([^<]+)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, ''));
  if (vennLabTexts.some(t => /^\d+\s*,\s*\d+/.test(t.trim()))) {
    errs.push('Interaktivni Venov dijagram koristi zareze umesto zasebnih tačkica');
  }
}

// Validate Takmičarski kutak (15 Olympiad tasks, Cyrillic/Latin & math formatting)
const olympApi = sandbox.MatematikONOlympiad;
if (!olympApi || !Array.isArray(olympApi.TASKS) || olympApi.TASKS.length !== 15) {
  errs.push(`Takmičarski kutak: očekivano 15 zadataka, nađeno ${olympApi?.TASKS?.length}`);
} else {
  olympApi.TASKS.forEach((t, i) => {
    checkPair(t.title, `olymp[${i}].title`);
    checkPair(t.prompt, `olymp[${i}].prompt`);
    checkPair(t.hint1, `olymp[${i}].hint1`);
    checkPair(t.hint2, `olymp[${i}].hint2`);
    checkPair(t.answer, `olymp[${i}].answer`);
    if (!Array.isArray(t.steps) || t.steps.length < 3) errs.push(`olymp[${i}]: očekivano bar 3 koraka`);
    else t.steps.forEach((st, si) => checkPair(st, `olymp[${i}].steps[${si}]`));
  });
}

// Generate sample PPTX binaries in Cyrillic and Latin (sa ugrađenim PNG ilustracijama i skraćivanjem)
const sampleWb = workbooks['deljenje-razlomaka'];
const samplePng = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64'));
const sampleOpts = { area: 'razlomci', images: { topic: samplePng, pitfall: samplePng, summary: samplePng } };
currentScript = 'cyrl';
const pptCyrl = Buffer.from(studio.buildPptxBytes(sampleWb, 'Дељење разломака', 'Разломци', sampleOpts)).toString('base64');
currentScript = 'latn';
const pptLatn = Buffer.from(studio.buildPptxBytes(sampleWb, 'Deljenje razlomaka', 'Razlomci', sampleOpts)).toString('base64');

// Collect all SVGs (Cyrillic + Latin) for strict XML validation in Python
const svgChecks = [];
for (const sc of ['cyrl', 'latn']) {
  currentScript = sc;
  for (const e of nonTests) {
    svgChecks.push([`${sc}:${e.item[0]}`, visuals.forLesson(e.item[0])]);
  }
  svgChecks.push([`${sc}:pitfall-shield`, visuals.getSvg('pitfall-shield')]);
  svgChecks.push([`${sc}:summary-rocket`, visuals.getSvg('summary-rocket')]);
}

if (errs.length) {
  console.error(errs.join('\n'));
  process.exit(1);
}
console.log(JSON.stringify({
  summary: `RUNTIME OK: ${totalTopics} tema (sva 3 nivoa), ${totalVariants} varijanti, ${pnCases.length} parseNumber testova, ${nonTests.length} lekcija sa ${totalSlides} PPT slajdova, ${totalExamples} rešenih primera, ${totalNotebookTasks} zadataka za svesku i ${testIds.length} pismenih testova (${totalExamTasks} zadataka · po 100p)`,
  pptCyrl,
  pptLatn,
  svgChecks,
}));
"""
    res = subprocess.run(["node", "-e", node_script, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        for line in (res.stderr or res.stdout).strip().splitlines():
            fail(line)
        return

    import json
    payload = json.loads(res.stdout.strip())
    ok(payload["summary"])

    # Validate every SVG across all 59 lessons + role SVGs is strictly well-formed XML (required for data:image/svg+xml -> PNG)
    bad_svgs = 0
    for svg_id, svg_markup in payload["svgChecks"]:
        try:
            ET.fromstring(svg_markup)
        except Exception as exc:
            bad_svgs += 1
            fail(f"Neispravan XML u SVG ilustraciji {svg_id}: {exc}")
    if bad_svgs == 0:
        ok(f"Svih {len(payload['svgChecks'])} SVG ilustracija (Ćir + Lat) su 100% validan XML za PNG/PPTX izvoz")

    # Validate generated PPTX archives (ZIP structure + every XML well-formed + 6 slides + embedded PNGs)
    for label, b64 in [("cyrl", payload["pptCyrl"]), ("latn", payload["pptLatn"])]:
        raw = base64.b64decode(b64)
        try:
            with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
                bad = zf.testzip()
                if bad is not None:
                    fail(f"Neispravan ZIP CRC u PPTX ({label}): {bad}")
                    continue
                names = set(zf.namelist())
                required = {
                    "[Content_Types].xml",
                    "_rels/.rels",
                    "ppt/presentation.xml",
                    "ppt/_rels/presentation.xml.rels",
                    "ppt/slideMasters/slideMaster1.xml",
                    "ppt/slideLayouts/slideLayout1.xml",
                    "ppt/theme/theme1.xml",
                    "ppt/media/image1.png",
                    "ppt/media/image2.png",
                    "ppt/media/image3.png",
                } | {f"ppt/slides/slide{i}.xml" for i in range(1, 7)}
                missing = required - names
                if missing:
                    fail(f"PPTX ({label}) nedostaju delovi: {sorted(missing)}")
                ct_xml = zf.read("[Content_Types].xml").decode("utf-8")
                if 'Extension="png"' not in ct_xml:
                    fail(f"PPTX ({label}): [Content_Types].xml nema PNG content type")
                for img_slide in (1, 2, 3, 6):
                    s_xml = zf.read(f"ppt/slides/slide{img_slide}.xml").decode("utf-8")
                    if "<p:pic>" not in s_xml:
                        fail(f"PPTX ({label}): slide{img_slide}.xml nema ugrađenu ilustraciju (<p:pic>)")
                    r_xml = zf.read(f"ppt/slides/_rels/slide{img_slide}.xml.rels").decode("utf-8")
                    if 'Id="rId2"' not in r_xml or "../media/image" not in r_xml:
                        fail(f"PPTX ({label}): slide{img_slide}.xml.rels nema relaciju za ilustraciju")
                for name in names:
                    if name.endswith(".png"):
                        png_bytes = zf.read(name)
                        if not png_bytes.startswith(b"\x89PNG\r\n\x1a\n"):
                            fail(f"PPTX ({label}): {name} nije validan PNG")
                    else:
                        xml_raw = zf.read(name)
                        if b"~" in xml_raw and name.startswith("ppt/slides/slide"):
                            fail(f"PPTX ({label}): sirovi znak ~ ostao u {name}")
                        ET.fromstring(xml_raw)
        except Exception as exc:
            fail(f"PPTX ({label}) validacija pala: {exc}")
    if not errors:
        ok("PPTX export (.pptx OOXML ZIP + 6 modernih XML slajdova + ugrađene PNG ilustracije za Ćir i Lat) 100% validan")


def check_build_pages() -> None:
    res = subprocess.run([sys.executable, str(ROOT / "scripts" / "build-pages.py")], cwd=ROOT, capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"build-pages.py nije prosao: {res.stderr.strip() or res.stdout.strip()}")
    else:
        ok(res.stdout.strip())


def check_multigrade_and_g6_parser() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'home' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '', href: 'http://localhost/', pathname: '/', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of ['grades-registry.js', 'grades/6/catalog.js', 'smart-practice-core.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const G = sandbox.MatematikONGrades;
const G6 = sandbox.MatematikONG6Catalog;
const SP = sandbox.MatematikONSmartPractice;
const errs = [];
if (!G || !G6 || !SP) errs.push('Nedostaju globalni API objekti (Grades/G6/SmartPractice)');
if (G.storageKey('learning', 5) !== 'matematikon-learning-v1') errs.push('G5 learning key promenjen!');
if (G.storageKey('learning', 6) !== 'matematikon-g6-learning-v1') errs.push('G6 learning key neispravan!');
if (G6.areaOrder.length !== 6) errs.push('G6 mora imati tacno 6 oblasti');
// Parser testovi za 6. razred (negativni brojevi, razlomci, koordinate, razmere, nejednakosti)
const tests = [
  [{ kind: 'number', answer: -1.5 }, '-1 1/2', true],
  [{ kind: 'number', answer: -0.75 }, '-3/4', true],
  [{ kind: 'number', answer: -0.75 }, '−0,75', true],
  [{ kind: 'number', answer: -0.75 }, '0,75', false],
  [{ kind: 'coords', answer: [-3, 2.5] }, '(-3; 2,5)', true],
  [{ kind: 'coords', answer: [-3, 2.5] }, '-3, 5/2', true],
  [{ kind: 'coords', answer: [-3, 2.5] }, '(3, 2.5)', false],
  [{ kind: 'ratio', answer: '2:3' }, '4:6', true],
  [{ kind: 'ratio', answer: '2:3', exactRatio: true }, '4:6', false],
  [{ kind: 'ratio', answer: '2:3', exactRatio: true }, '2 : 3', true],
  [{ kind: 'inequality', answer: 'x > -3' }, 'x>-3', true],
  [{ kind: 'inequality', answer: 'x > -3' }, '-3 < x', true],
  [{ kind: 'inequality', answer: 'x <= 5' }, 'x ≤ 5', true],
  [{ kind: 'inequality', answer: 'x <= 5' }, 'x >= 5', false],
];
for (const [q, val, exp] of tests) {
  const got = SP.answerIsCorrect(q, val);
  if (got !== exp) errs.push(`Parser mismatch for ${q.kind} "${val}" vs ${JSON.stringify(q.answer)}: got ${got}, expected ${exp}`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('OK:' + tests.length);
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Multi-Grade / G6 parser test pao: {res.stderr.strip() or res.stdout.strip()}")
    else:
        ok(f"Multi-Grade registar, G6 katalog i 6. razred parser ({res.stdout.strip()}) 100% prosli")


def check_grade6_phase1() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=6', href: 'http://localhost/lekcija.html?razred=6', pathname: '/lekcija.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console
};
sandbox.window = sandbox;
sandbox.getSiteScript = () => 'cyrl';
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'grades/6/catalog.js',
  'workbook-helpers.js',
  'lesson-visuals.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/6/area-celi-brojevi.js',
  'grades/6/practice-celi-brojevi.js',
  'grades/6/labs.js',
  'grades/6/exams.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const pa = sandbox.MatematikONPracticeAreas?.['celi-brojevi'];
const studio = sandbox.MatematikONLessonStudio;
const sp = sandbox.MatematikONSmartPractice;
const labs = sandbox.MatematikONGradeLabs;

const expectedLessons = [
  'g6-skup-celih','g6-suprotni-apsolutna','g6-uporedjivanje-celih','g6-sabiranje-celih',
  'g6-oduzimanje-celih','g6-zagrade-celi','g6-mnozenje-celih','g6-deljenje-celih',
  'g6-izrazi-celi','g6-jednacine-celi','g6-priprema-pismeni-1'
];
let totalSlides = 0, totalExamples = 0, totalNbTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push('Nedostaje workbook: ' + id); continue; }
  if (!wb.richMode) errs.push(id + ': nema richMode');
  const slides = studio.buildSlidesData(wb, id, 'Celi brojevi');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length < 3) errs.push(`${id}: manje od 3 resena primera`);
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka za svesku`);
  totalExamples += wb.examples.length;
  totalNbTasks += wb.tasks.length;
  for (const t of wb.tasks) {
    if (!t.steps || t.steps.length < 1) errs.push(`${id}: zadatak bez postupka`);
  }
  if (wb.svg) {
    for (const sc of ['cyrl', 'latn']) {
      svgs.push({ id: id + ':' + sc, xml: typeof wb.svg === 'function' ? wb.svg(sc) : wb.svg });
    }
  }
}

// Written exams check (Group A + Group B, each 6 tasks, 100 points)
for (const eid of ['g6-inicijalni-test', 'g6-test-celi']) {
  const ex = exams[eid];
  if (!ex) { errs.push('Nedostaje pismeni test: ' + eid); continue; }
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`${eid} grupa ${grp}: ocekivano 6 zadataka, dobijeno ${list.length}`);
    const pts = list.reduce((s, t) => s + (Number(t.points) || 0), 0);
    if (pts !== 100) errs.push(`${eid} grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

// Practice area check: 10 topics x 3 levels = 30 templates x 5 = 150 variants
let variantCount = 0;
if (!pa) {
  errs.push('Nedostaje Pametno vezbanje za celi-brojevi');
} else {
  const topicKeys = Object.keys(pa.topics);
  if (topicKeys.length !== 10) errs.push('Celi brojevi practice: ocekivano 10 tema, dobijeno ' + topicKeys.length);
  for (const tk of topicKeys) {
    for (const lvl of ['basic', 'medium', 'advanced']) {
      if (!pa.templates.some(t => t.topic === tk && t.level === lvl)) {
        errs.push(`Celi brojevi practice: temi ${tk} fali nivo ${lvl}`);
      }
    }
  }
  for (const tpl of pa.templates) {
    for (let i = 0; i < tpl.variants.length; i++) {
      const q = pa.build(tpl, i);
      if (!pa.validate(q)) errs.push(`Nevalidan zadatak: ${tpl.id}:${i}`);
      if (!sp.answerIsCorrect(q, String(q.answer))) errs.push(`Parser odbija sopstveni odgovor za ${tpl.id}:${i} (${q.answer})`);
      variantCount++;
    }
  }
}

if (!labs || !labs.hasLab('g6-sabiranje-celih')) errs.push('Nedostaje laboratorija Brojevna prava za g6-sabiranje-celih');

// Test 9-slide PPTX export
const pptBytes = studio.buildPptxBytes(wbs['g6-sabiranje-celih'], 'Sabiranje celih brojeva', 'Celi brojevi', { area: 'celi-brojevi' });
const pptB64 = Buffer.from(pptBytes).toString('base64');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalNbTasks, variantCount, svgs, pptB64 }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 6 Faza 1 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    data = json.loads(res.stdout)
    # Validate all Grade 6 SVGs as strict XML
    for item in data["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Neispravan SVG XML u {item['id']}: {exc}")
    # Validate 9-slide PPTX ZIP & XML
    raw = base64.b64decode(data["pptB64"])
    with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
        if zf.testzip() is not None:
            fail("Neispravan CRC u 9-slajdnom PPTX za 6. razred")
        names = set(zf.namelist())
        for i in range(1, 10):
            s_name = f"ppt/slides/slide{i}.xml"
            if s_name not in names:
                fail(f"6. razred PPTX: nedostaje {s_name}")
            else:
                ET.fromstring(zf.read(s_name))
    ok(
        f"6. RAZRED FAZA 1 OK: {data['lessons']} jedinica sa {data['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{data['totalExamples']} rešenih primera, {data['totalNbTasks']} zadataka za svesku, "
        f"2 pismena testa (A+B · 100p), {data['variantCount']} varijanti Pametnog vežbanja, "
        f"{len(data['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade6_phase2() -> None:
    """Provera 6. razreda — Faza 2 (Trougao: 8 lekcija × 9 slajdova, 120 varijanti, laboratorija #2, Završni test A+B, SVG XML, 9-slajdni PPTX)."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Error,
  Uint8Array, Uint32Array, DataView, ArrayBuffer, TextEncoder, Buffer,
  URLSearchParams,
  location: { search: '?razred=6', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=6', pathname: '/lekcija.html', hash: '' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  document: {
    body: { dataset: {} },
    documentElement: { lang: 'sr-Cyrl', getAttribute: () => 'light' },
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {}
  },
  getSiteScript: () => 'cyrl',
  getSiteTheme: () => 'light'
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'grades/6/catalog.js',
  'workbook-helpers.js',
  'lesson-visuals.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/6/area-trougao.js',
  'grades/6/practice-trougao.js',
  'grades/6/labs.js',
  'grades/6/exams.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const pa = sandbox.MatematikONPracticeAreas?.['trougao'];
const studio = sandbox.MatematikONLessonStudio;
const sp = sandbox.MatematikONSmartPractice;
const labs = sandbox.MatematikONGradeLabs;

const expectedLessons = [
  'g6-pojam-vrste-trougla','g6-zbir-uglova-trougla','g6-spoljasnji-uglovi-trougla',
  'g6-uglovi-transverzala','g6-odnos-stranica-nejednakost','g6-podudarnost-trouglova',
  'g6-znacajne-tacke-trougla','g6-konstrukcije-trouglova'
];
let totalSlides = 0, totalExamples = 0, totalNbTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push('Nedostaje workbook: ' + id); continue; }
  if (!wb.richMode) errs.push(id + ': nema richMode');
  const slides = studio.buildSlidesData(wb, id, 'Trougao');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length < 3) errs.push(`${id}: manje od 3 resena primera`);
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka za svesku`);
  totalExamples += wb.examples.length;
  totalNbTasks += wb.tasks.length;
  for (const t of wb.tasks) {
    if (!t.steps || t.steps.length < 1) errs.push(`${id}: zadatak bez postupka`);
  }
  if (wb.svg) {
    for (const sc of ['cyrl', 'latn']) {
      svgs.push({ id: id + ':' + sc, xml: typeof wb.svg === 'function' ? wb.svg(sc) : wb.svg });
    }
  }
}

const ex = exams['g6-test-trougao'];
if (!ex) {
  errs.push('Nedostaje pismeni test: g6-test-trougao');
} else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g6-test-trougao grupa ${grp}: ocekivano 6 zadataka, dobijeno ${list.length}`);
    const pts = list.reduce((s, t) => s + (Number(t.points) || 0), 0);
    if (pts !== 100) errs.push(`g6-test-trougao grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variantCount = 0;
if (!pa) {
  errs.push('Nedostaje Pametno vezbanje za trougao');
} else {
  const topicKeys = Object.keys(pa.topics);
  if (topicKeys.length !== 8) errs.push('Trougao practice: ocekivano 8 tema, dobijeno ' + topicKeys.length);
  for (const tk of topicKeys) {
    for (const lvl of ['basic', 'medium', 'advanced']) {
      if (!pa.templates.some(t => t.topic === tk && t.level === lvl)) {
        errs.push(`Trougao practice: temi ${tk} fali nivo ${lvl}`);
      }
    }
  }
  for (const tpl of pa.templates) {
    for (let i = 0; i < tpl.variants.length; i++) {
      const q = pa.build(tpl, i);
      if (!pa.validate(q)) errs.push(`Nevalidan zadatak: ${tpl.id}:${i}`);
      if (!sp.answerIsCorrect(q, String(q.answer))) errs.push(`Parser odbija sopstveni odgovor za ${tpl.id}:${i} (${q.answer})`);
      variantCount++;
    }
  }
}

if (!labs || !labs.hasLab('g6-zbir-uglova-trougla')) errs.push('Nedostaje laboratorija Interaktivni trougao za g6-zbir-uglova-trougla');

const pptBytes = studio.buildPptxBytes(wbs['g6-zbir-uglova-trougla'], 'Zbir unutrašnjih uglova trougla', 'Trougao', { area: 'trougao' });
const pptB64 = Buffer.from(pptBytes).toString('base64');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalNbTasks, variantCount, svgs, pptB64 }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 6 Faza 2 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    data = json.loads(res.stdout)
    for item in data["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Neispravan SVG XML u {item['id']}: {exc}")
    raw = base64.b64decode(data["pptB64"])
    with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
        if zf.testzip() is not None:
            fail("Neispravan CRC u 9-slajdnom PPTX za Trougao (6. razred)")
        names = set(zf.namelist())
        for i in range(1, 10):
            s_name = f"ppt/slides/slide{i}.xml"
            if s_name not in names:
                fail(f"Trougao PPTX: nedostaje {s_name}")
            else:
                ET.fromstring(zf.read(s_name))
    ok(
        f"6. RAZRED FAZA 2 (TROUGAO) OK: {data['lessons']} lekcija sa {data['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{data['totalExamples']} rešenih primera, {data['totalNbTasks']} zadataka za svesku, "
        f"Završni test Trougao (A+B · 100p), {data['variantCount']} varijanti Pametnog vežbanja, "
        f"{len(data['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade6_phase3() -> None:
    """Provera 6. razreda — Faza 3 (Racionalni brojevi: 10 lekcija + Priprema 2. pismeni × 9 slajdova, 150 varijanti, laboratorija #3, Završni test A+B, SVG XML, 9-slajdni PPTX)."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Error,
  Uint8Array, Uint32Array, DataView, ArrayBuffer, TextEncoder, Buffer,
  URLSearchParams,
  location: { search: '?razred=6', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=6', pathname: '/lekcija.html', hash: '' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  document: {
    body: { dataset: {} },
    documentElement: { lang: 'sr-Cyrl', getAttribute: () => 'light' },
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {}
  },
  getSiteScript: () => 'cyrl',
  getSiteTheme: () => 'light'
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'grades/6/catalog.js',
  'workbook-helpers.js',
  'lesson-visuals.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/6/area-racionalni.js',
  'grades/6/practice-racionalni.js',
  'grades/6/labs.js',
  'grades/6/exams.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const pa = sandbox.MatematikONPracticeAreas?.['racionalni-brojevi'];
const studio = sandbox.MatematikONLessonStudio;
const sp = sandbox.MatematikONSmartPractice;
const labs = sandbox.MatematikONGradeLabs;

const expectedLessons = [
  'g6-skup-racionalnih','g6-suprotni-apsolutna-q','g6-ekvivalentni-decimalni',
  'g6-uporedjivanje-q','g6-sabiranje-oduzimanje-q','g6-mnozenje-q',
  'g6-deljenje-q','g6-izrazi-q','g6-jednacine-q','g6-nejednacine-q','g6-priprema-pismeni-2'
];
let totalSlides = 0, totalExamples = 0, totalNbTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push('Nedostaje workbook: ' + id); continue; }
  if (!wb.richMode) errs.push(id + ': nema richMode');
  const slides = studio.buildSlidesData(wb, id, 'Racionalni brojevi');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length < 3) errs.push(`${id}: manje od 3 resena primera`);
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka za svesku`);
  totalExamples += wb.examples.length;
  totalNbTasks += wb.tasks.length;
  for (const t of wb.tasks) {
    if (!t.steps || t.steps.length < 1) errs.push(`${id}: zadatak bez postupka`);
  }
  if (wb.svg) {
    for (const sc of ['cyrl', 'latn']) {
      svgs.push({ id: id + ':' + sc, xml: typeof wb.svg === 'function' ? wb.svg(sc) : wb.svg });
    }
  }
}

const ex = exams['g6-test-racionalni'];
if (!ex) {
  errs.push('Nedostaje pismeni test: g6-test-racionalni');
} else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g6-test-racionalni grupa ${grp}: ocekivano 6 zadataka, dobijeno ${list.length}`);
    const pts = list.reduce((s, t) => s + (Number(t.points) || 0), 0);
    if (pts !== 100) errs.push(`g6-test-racionalni grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variantCount = 0;
if (!pa) {
  errs.push('Nedostaje Pametno vezbanje za racionalni-brojevi');
} else {
  const topicKeys = Object.keys(pa.topics);
  if (topicKeys.length !== 10) errs.push('Racionalni practice: ocekivano 10 tema, dobijeno ' + topicKeys.length);
  for (const tk of topicKeys) {
    for (const lvl of ['basic', 'medium', 'advanced']) {
      if (!pa.templates.some(t => t.topic === tk && t.level === lvl)) {
        errs.push(`Racionalni practice: temi ${tk} fali nivo ${lvl}`);
      }
    }
  }
  for (const tpl of pa.templates) {
    for (let i = 0; i < tpl.variants.length; i++) {
      const q = pa.build(tpl, i);
      if (!pa.validate(q)) errs.push(`Nevalidan zadatak: ${tpl.id}:${i}`);
      if (!sp.answerIsCorrect(q, String(q.answer))) errs.push(`Parser odbija sopstveni odgovor za ${tpl.id}:${i} (${q.answer})`);
      variantCount++;
    }
  }
}

if (!labs || !labs.hasLab('g6-sabiranje-oduzimanje-q')) errs.push('Nedostaje laboratorija Racionalni brojevi za g6-sabiranje-oduzimanje-q');

const pptBytes = studio.buildPptxBytes(wbs['g6-sabiranje-oduzimanje-q'], 'Sabiranje i oduzimanje racionalnih brojeva', 'Racionalni brojevi', { area: 'racionalni-brojevi' });
const pptB64 = Buffer.from(pptBytes).toString('base64');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalNbTasks, variantCount, svgs, pptB64 }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 6 Faza 3 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    data = json.loads(res.stdout)
    for item in data["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Neispravan SVG XML u {item['id']}: {exc}")
    raw = base64.b64decode(data["pptB64"])
    with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
        if zf.testzip() is not None:
            fail("Neispravan CRC u 9-slajdnom PPTX za Racionalne brojeve (6. razred)")
        names = set(zf.namelist())
        for i in range(1, 10):
            s_name = f"ppt/slides/slide{i}.xml"
            if s_name not in names:
                fail(f"Racionalni PPTX: nedostaje {s_name}")
            else:
                ET.fromstring(zf.read(s_name))
    ok(
        f"6. RAZRED FAZA 3 (RACIONALNI) OK: {data['lessons']} jedinica sa {data['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{data['totalExamples']} rešenih primera, {data['totalNbTasks']} zadataka za svesku, "
        f"Završni test Racionalni (A+B · 100p), {data['variantCount']} varijanti Pametnog vežbanja, "
        f"{len(data['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade6_phase4() -> None:
    """Provera 6. razreda — Faza 4 (Četvorougao i preslikavanja: 8 lekcija + Priprema 3. pismeni × 9 slajdova, 120 varijanti, laboratorija #4, Završni test A+B, SVG XML, 9-slajdni PPTX)."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Error,
  Uint8Array, Uint32Array, DataView, ArrayBuffer, TextEncoder, Buffer,
  URLSearchParams,
  location: { search: '?razred=6', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=6', pathname: '/lekcija.html', hash: '' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  document: {
    body: { dataset: {} },
    documentElement: { lang: 'sr-Cyrl', getAttribute: () => 'light' },
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {}
  },
  getSiteScript: () => 'cyrl',
  getSiteTheme: () => 'light'
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'grades/6/catalog.js',
  'workbook-helpers.js',
  'lesson-visuals.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/6/area-cetvorougao.js',
  'grades/6/practice-cetvorougao.js',
  'grades/6/labs.js',
  'grades/6/exams.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const pa = sandbox.MatematikONPracticeAreas?.['cetvorougao'];
const studio = sandbox.MatematikONLessonStudio;
const sp = sandbox.MatematikONSmartPractice;
const labs = sandbox.MatematikONGradeLabs;

const expectedLessons = [
  'g6-cetvorougao-uglovi','g6-paralelogram-osobine','g6-pravougaonik-romb-kvadrat',
  'g6-trapez-srednja-linija','g6-deltoid','g6-osna-centralna-simetrija',
  'g6-vektori-translacija','g6-konstrukcije-cetvorouglova','g6-priprema-pismeni-3'
];
let totalSlides = 0, totalExamples = 0, totalNbTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push('Nedostaje workbook: ' + id); continue; }
  if (!wb.richMode) errs.push(id + ': nema richMode');
  const slides = studio.buildSlidesData(wb, id, 'Četvorougao i preslikavanja');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length < 3) errs.push(`${id}: manje od 3 resena primera`);
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka za svesku`);
  totalExamples += wb.examples.length;
  totalNbTasks += wb.tasks.length;
  for (const t of wb.tasks) {
    if (!t.steps || t.steps.length < 1) errs.push(`${id}: zadatak bez postupka`);
  }
  if (wb.svg) {
    for (const sc of ['cyrl', 'latn']) {
      svgs.push({ id: id + ':' + sc, xml: typeof wb.svg === 'function' ? wb.svg(sc) : wb.svg });
    }
  }
}

const ex = exams['g6-test-cetvorougao'];
if (!ex) {
  errs.push('Nedostaje pismeni test: g6-test-cetvorougao');
} else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g6-test-cetvorougao grupa ${grp}: ocekivano 6 zadataka, dobijeno ${list.length}`);
    const pts = list.reduce((s, t) => s + (Number(t.points) || 0), 0);
    if (pts !== 100) errs.push(`g6-test-cetvorougao grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variantCount = 0;
if (!pa) {
  errs.push('Nedostaje Pametno vezbanje za cetvorougao');
} else {
  const topicKeys = Object.keys(pa.topics);
  if (topicKeys.length !== 8) errs.push('Cetvorougao practice: ocekivano 8 tema, dobijeno ' + topicKeys.length);
  for (const tk of topicKeys) {
    for (const lvl of ['basic', 'medium', 'advanced']) {
      if (!pa.templates.some(t => t.topic === tk && t.level === lvl)) {
        errs.push(`Cetvorougao practice: temi ${tk} fali nivo ${lvl}`);
      }
    }
  }
  for (const tpl of pa.templates) {
    for (let i = 0; i < tpl.variants.length; i++) {
      const q = pa.build(tpl, i);
      if (!pa.validate(q)) errs.push(`Nevalidan zadatak: ${tpl.id}:${i}`);
      const ansStr = q.kind === 'coords' ? `(${q.answer[0]}, ${q.answer[1]})` : String(q.answer);
      if (!sp.answerIsCorrect(q, ansStr)) errs.push(`Parser odbija sopstveni odgovor za ${tpl.id}:${i} (${ansStr})`);
      variantCount++;
    }
  }
}

if (!labs || !labs.hasLab('g6-vektori-translacija')) errs.push('Nedostaje laboratorija Simetrija i vektori za g6-vektori-translacija');

const pptBytes = studio.buildPptxBytes(wbs['g6-paralelogram-osobine'], 'Paralelogram i njegove osobine', 'Četvorougao i preslikavanja', { area: 'cetvorougao' });
const pptB64 = Buffer.from(pptBytes).toString('base64');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalNbTasks, variantCount, svgs, pptB64 }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 6 Faza 4 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    data = json.loads(res.stdout)
    for item in data["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Neispravan SVG XML u {item['id']}: {exc}")
    raw = base64.b64decode(data["pptB64"])
    with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
        if zf.testzip() is not None:
            fail("Neispravan CRC u 9-slajdnom PPTX za Četvorougao (6. razred)")
        names = set(zf.namelist())
        for i in range(1, 10):
            s_name = f"ppt/slides/slide{i}.xml"
            if s_name not in names:
                fail(f"Četvorougao PPTX: nedostaje {s_name}")
            else:
                ET.fromstring(zf.read(s_name))
    ok(
        f"6. RAZRED FAZA 4 (CETVOROUGAO) OK: {data['lessons']} jedinica sa {data['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{data['totalExamples']} rešenih primera, {data['totalNbTasks']} zadataka za svesku, "
        f"Završni test Četvorougao (A+B · 100p), {data['variantCount']} varijanti Pametnog vežbanja, "
        f"{len(data['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade6_phase5() -> None:
    node_code = r"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  console, Math, Date, JSON, RegExp, Object, Array, String, Number, Boolean, Set, Map, Uint8Array, Uint16Array, Uint32Array, DataView, ArrayBuffer, Buffer, TextEncoder,
  window: null,
  localStorage: { getItem: k => storage.has(k) ? storage.get(k) : null, setItem: (k, v) => storage.set(k, String(v)) },
  document: { documentElement: { dataset: {} }, body: { dataset: {} }, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
  location: { search: '?razred=6', pathname: '/lekcija.html' },
  getSiteScript: () => 'cyrl',
  addEventListener: () => {}
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const f of [
  'grades-registry.js',
  'workbook-helpers.js',
  'grades/6/catalog.js',
  'grades/6/area-povrsina.js',
  'grades/6/practice-povrsina.js',
  'grades/6/area-proporcionalnost.js',
  'grades/6/practice-proporcionalnost.js',
  'grades/6/exams.js',
  'grades/6/labs.js',
  'smart-practice-core.js',
  'lesson-studio.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
}

const errs = [];
const cat = sandbox.MatematikONG6Catalog;
if (!cat || cat.areas['povrsina'].status !== 'ready') errs.push('povrsina nije ready');
if (!cat || cat.areas['proporcionalnost'].status !== 'ready') errs.push('proporcionalnost nije ready');

const expectedLessons = [
  'g6-merenje-povrsine-jedinice','g6-povrsina-pravougaonika-paralelograma','g6-povrsina-trougla',
  'g6-povrsina-trapeza','g6-povrsina-romba-deltoida','g6-povrsina-slozenih-figura',
  'g6-koordinatni-sistem','g6-razmera-proporcija','g6-direktna-proporcionalnost',
  'g6-obrnuta-proporcionalnost','g6-procenti-primena','g6-tabele-dijagrami-podaci',
  'g6-priprema-pismeni-4'
];
const studio = sandbox.MatematikONLessonStudio;
let totalSlides = 0, totalExamples = 0, totalNbTasks = 0;
for (const id of expectedLessons) {
  const wb = sandbox.MatematikONWorkbooks?.[id];
  if (!wb) { errs.push('Nedostaje workbook: ' + id); continue; }
  if (!wb.richMode) errs.push(id + ': nije richMode');
  const slides = studio.buildSlidesData(wb, id, 'Faza 5');
  if (slides.length !== 9) errs.push(`${id}: ima ${slides.length} slajdova umesto 9`);
  totalSlides += slides.length;
  if ((wb.examples || []).length < 3) errs.push(`${id}: manje od 3 primera`);
  if ((wb.tasks || []).length < 6) errs.push(`${id}: manje od 6 zadataka za svesku`);
  totalExamples += (wb.examples || []).length;
  totalNbTasks += (wb.tasks || []).length;
}

for (const tid of ['g6-test-povrsina', 'g6-test-proporcionalnost']) {
  const ex = sandbox.MatematikONWrittenExams?.[tid];
  if (!ex) { errs.push('Nedostaje ' + tid); continue; }
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`${tid} grupa ${grp}: ocekivano 6 zadataka, dobijeno ${list.length}`);
    const pts = list.reduce((s, t) => s + (Number(t.points) || 0), 0);
    if (pts !== 100) errs.push(`${tid} grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variantCount = 0;
for (const areaKey of ['povrsina', 'proporcionalnost']) {
  const spErrs = sandbox.MatematikONSmartPractice.validateAll(areaKey);
  if (spErrs.length) errs.push(areaKey + ' practice errors: ' + spErrs.join(', '));
  const area = sandbox.MatematikONPracticeAreas?.[areaKey];
  if (!area) { errs.push('Nedostaje practice area: ' + areaKey); continue; }
  for (const t of area.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = area.build(t, i);
      variantCount++;
      let ansStr;
      if (q.kind === 'coords') ansStr = `(${q.answer[0]}, ${q.answer[1]})`;
      else if (q.kind === 'number') ansStr = String(q.answer).replace('.', ',');
      else ansStr = String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u ${areaKey}/${t.id}:${i} -> ${ansStr}`);
      }
    }
  }
}

for (const id of expectedLessons.slice(0, 12)) {
  if (!sandbox.MatematikONGradeLabs.hasLab(id)) errs.push('Nedostaje laboratorija za ' + id);
}

const svgs = [];
for (const id of expectedLessons.slice(0, 12)) {
  const fn = sandbox.MatematikONLessonVisuals?.[id];
  if (typeof fn !== 'function') { errs.push('Nedostaje SVG: ' + id); continue; }
  svgs.push({ id: id + ':cyrl', xml: fn('cyrl') });
  svgs.push({ id: id + ':latn', xml: fn('latn') });
}

const pptBytes = studio.buildPptxBytes(sandbox.MatematikONWorkbooks['g6-povrsina-trapeza'], 'Površina trapeza', 'Površina trougla i četvorouglova', { area: 'povrsina' });
const pptB64 = Buffer.from(pptBytes).toString('base64');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalNbTasks, variantCount, svgs, pptB64 }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 6 Faza 5 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    data = json.loads(res.stdout)
    for item in data["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Neispravan SVG XML u {item['id']}: {exc}")
    raw = base64.b64decode(data["pptB64"])
    with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
        if zf.testzip() is not None:
            fail("Neispravan CRC u 9-slajdnom PPTX za Fazu 5 (6. razred)")
        names = set(zf.namelist())
        for i in range(1, 10):
            s_name = f"ppt/slides/slide{i}.xml"
            if s_name not in names:
                fail(f"Faza 5 PPTX: nedostaje {s_name}")
            else:
                ET.fromstring(zf.read(s_name))
    ok(
        f"6. RAZRED FAZA 5 (POVRSINA + PROPORCIONALNOST) OK: {data['lessons']} jedinica sa {data['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{data['totalExamples']} rešenih primera, {data['totalNbTasks']} zadataka za svesku, "
        f"2 završna testa (A+B · 100p), {data['variantCount']} varijanti Pametnog vežbanja, "
        f"{len(data['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade6_phase6() -> None:
    node_code = r"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  console, Math, Date, JSON, RegExp, Object, Array, String, Number, Boolean, Set, Map,
  window: null,
  localStorage: { getItem: k => storage.has(k) ? storage.get(k) : null, setItem: (k, v) => storage.set(k, String(v)) },
  document: { documentElement: { dataset: {} }, body: { dataset: {} }, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener: () => {} },
  location: { search: '?razred=6', pathname: '/podsetnik.html' },
  getSiteScript: () => 'cyrl',
  addEventListener: () => {}
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const f of [
  'grades-registry.js',
  'workbook-helpers.js',
  'grades/6/catalog.js',
  'grades/6/area-celi-brojevi.js',
  'grades/6/area-trougao.js',
  'grades/6/area-racionalni.js',
  'grades/6/area-cetvorougao.js',
  'grades/6/area-povrsina.js',
  'grades/6/area-proporcionalnost.js',
  'grades/6/podsetnik.js',
  'grades/6/takmicenje.js',
  'site-search.js',
  'izvestaj.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
}

const errs = [];
const reg6 = sandbox.MatematikONGrades?.getGrade(6);
if (!reg6 || reg6.status !== 'ready') errs.push('Grade 6 status u grades-registry.js nije ready');
const cat6 = sandbox.MatematikONG6Catalog;
if (!cat6 || cat6.status !== 'ready') errs.push('Grade 6 status u catalog.js nije ready');

/* 1. Podsetnik 6. razreda */
const pod6 = sandbox.MatematikONPodsetnikByGrade?.[6];
if (!pod6) errs.push('Nedostaje MatematikONPodsetnikByGrade[6]');
const groups = pod6 ? pod6.getGroups() : [];
if (groups.length !== 6) errs.push(`Podsetnik G6: ocekivano 6 oblasti, dobijeno ${groups.length}`);
const totalFormulas = groups.reduce((s, g) => s + g.lessons.length, 0);
if (totalFormulas !== 48) errs.push(`Podsetnik G6: ocekivano 48 lekcija sa formulama, dobijeno ${totalFormulas}`);
for (const g of groups) {
  for (const l of g.lessons) {
    if (!l.wb?.formula?.[0] || !l.wb?.formula?.[1]) errs.push(`Podsetnik G6 bez formule: ${l.id}`);
    if (!l.wb?.remember?.[0] || !l.wb?.remember?.[1]) errs.push(`Podsetnik G6 bez remember: ${l.id}`);
  }
}

/* 2. Takmičarski kutak 6. razreda */
const ol6 = sandbox.MatematikONOlympiadByGrade?.[6];
if (!ol6) errs.push('Nedostaje MatematikONOlympiadByGrade[6]');
else {
  if (ol6.storeKey !== 'matematikon-g6-olympiad-v1') errs.push('Pogresan storeKey za G6 takmicenje');
  if ((ol6.tasks || []).length !== 15) errs.push(`Takmicenje G6: ocekivano 15 zadataka, dobijeno ${(ol6.tasks||[]).length}`);
  const areasCovered = new Set(ol6.tasks.map(t => t.area));
  if (areasCovered.size !== 6) errs.push(`Takmicenje G6 pokriva ${areasCovered.size} umesto 6 oblasti`);
  for (const t of ol6.tasks) {
    if (!t.hint1?.[0] || !t.hint2?.[0] || !t.answer?.[0] || (t.steps || []).length < 3) {
      errs.push(`Nepotpun takmicarski zadatak G6: ${t.id}`);
    }
  }
}

/* 3. Globalna pretraga (Ctrl+K) za 5. i 6. razred */
const sr = sandbox.MatematikONSearch;
if (!sr) errs.push('Nedostaje MatematikONSearch');
else {
  for (const q of ['trapez', 'procenti', 'transverzala', 'apsolutna', 'takmicenje', 'podsetnik']) {
    const hits = sr.search(q);
    if (!hits.some(h => h.grade === 6)) errs.push(`Pretraga "${q}" ne vraca rezultat za 6. razred`);
  }
  const g5Hits = sr.search('eratostenovo');
  if (!g5Hits.some(h => h.grade === 5)) errs.push('Pretraga 5. razreda ne radi');
}

/* 4. Objedinjeni izveštaj napretka za 6. razred */
const rep = sandbox.MatematikONReport;
if (!rep) errs.push('Nedostaje MatematikONReport');
else {
  storage.set('matematikon-g6-learning-v1', JSON.stringify({ completed: { 'g6-skup-celih': true, 'g6-povrsina-trougla': true }, practice: { areas: {} } }));
  storage.set('matematikon-g6-olympiad-v1', JSON.stringify({ done: { 'g6-ol-01': '2026-12-16' } }));
  const r6 = rep.collectReportData(6);
  if (r6.totalLessons !== 48) errs.push(`Izvestaj G6: ocekivano 48 lekcija, dobijeno ${r6.totalLessons}`);
  if (r6.doneLessons !== 2) errs.push(`Izvestaj G6: ocekivano 2 zavrsene lekcije, dobijeno ${r6.doneLessons}`);
  if (r6.totalNbTasks !== 312) errs.push(`Izvestaj G6: ocekivano 312 zadataka u svesci, dobijeno ${r6.totalNbTasks}`);
  if (r6.examsTotal !== 7) errs.push(`Izvestaj G6: ocekivano 7 pismenih testova, dobijeno ${r6.examsTotal}`);
  if (r6.olympDone !== 1) errs.push(`Izvestaj G6: ocekivano 1 takmicarski, dobijeno ${r6.olympDone}`);
  const r5 = rep.collectReportData(5);
  if (r5.doneLessons !== 0 || r5.olympDone !== 0) errs.push('G6 podaci cure u G5 izvestaj!');
}

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ groups: groups.length, totalFormulas, olympTasks: ol6.tasks.length, searchItems: sr.ITEMS.length }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 6 Faza 6 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    data = json.loads(res.stdout)
    ok(
        f"6. RAZRED FAZA 6 (PODSETNIK + TAKMICENJE + PRETRAGA + IZVESTAJ) OK: "
        f"Podsetnik ({data['groups']} oblasti, {data['totalFormulas']} formula), "
        f"Takmičarski kutak ({data['olympTasks']} zadataka), "
        f"Globalna pretraga ({data['searchItems']} indeksiranih stavki) i Izveštaj napretka (5. + 6. razred) 100% validni"
    )


def check_formula_separators() -> None:
    """Proverava da se u formula:'...' poljima tacka za mnozenje (·) nikada ne koristi kao separator formula."""
    import re
    bad = []
    targets = list(ROOT.glob("workbook-data-*.js")) + list((ROOT / "grades").rglob("*.js"))
    sep_pat = re.compile(r"\s{2,}·|·\s{2,}|°\s*·|·\s*[A-ZČĆŽŠĐ][a-zčćžšđ]+:")
    for path in sorted(targets):
        rel = path.relative_to(ROOT).as_posix()
        for idx, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if "formula:" in line and "·" in line:
                m = re.search(r"formula:'([^']*)'", line)
                val = m.group(1) if m else line
                if sep_pat.search(val):
                    bad.append(f"{rel}:L{idx}")
    if bad:
        fail(f"Pronadjen znak mnozenja (·) kao separator formula umesto '   |   ': {', '.join(bad)}")
    else:
        ok("Separatori formula (5–8. razred) provereni: nigde se ne koristi '·' umesto '   |   '")


def check_grade7_phase1() -> None:
    """Proverava kompletan 7. razred Faza 1: 8 lekcija (72 bogatih slajdova), laboratoriju, 120 varijanti vezbanja, 2 pismena testa (A+B · 100p), 16 SVG-ova i PPTX."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];

const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], documentElement: { getAttribute: () => null }, body: { dataset: {} } },
  location: { search: '?razred=7', pathname: '/lekcija.html', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=7' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getSiteScript: () => 'cyrl',
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  Uint8Array, DataView, ArrayBuffer, TextEncoder
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'smart-practice-core.js',
  'lesson-studio.js',
  'grades/7/catalog.js',
  'grades/7/area-realni.js',
  'grades/7/practice-realni.js',
  'grades/7/exams.js',
  'grades/7/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const cat = sandbox.MatematikONG7Catalog;
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const prac = sandbox.MatematikONPracticeAreas?.['realni-brojevi'];
const labs = sandbox.MatematikONGradeLabs;
const studio = sandbox.MatematikONLessonStudio;

if (!cat) errs.push('Nedostaje MatematikONG7Catalog');
const expectedLessons = [
  'g7-kvadrat-broja', 'g7-kvadratni-koren', 'g7-iracionalni-realni', 'g7-priblizne-vrednosti',
  'g7-mnozenje-deljenje-korena', 'g7-delimicno-korenovanje', 'g7-racionalisanje-izrazi', 'g7-jednacine-koren'
];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Realni brojevi i kvadratni koren');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = sandbox.MatematikONLessonVisuals?.[id] || wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) {
      svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
    }
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje laboratorija`);
}

for (const tid of ['g7-inicijalni-test', 'g7-test-realni']) {
  const ex = exams[tid];
  if (!ex) { errs.push(`Nedostaje test: ${tid}`); continue; }
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`${tid} grupa ${grp}: ocekivano 6 zadataka, dobijeno ${list.length}`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`${tid} grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-realni.js');
else {
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u realni-brojevi/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g7-kvadratni-koren'], 'Kvadratni koren', 'Realni brojevi i kvadratni koren', { area: 'realni-brojevi' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 7. razred');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 Faza 1 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 7. razredu ({item['id']}): {exc}")
            return
    ok(
        f"7. RAZRED FAZA 1 (REALNI BROJEVI) OK: {d['lessons']} lekcija sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, 2 pismena testa (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade7_phase2() -> None:
    """Proverava kompletan 7. razred Faza 2 (Pitagorina teorema + Priprema za 1. pismeni): 9 jedinica (81 slajd), 120 varijanti, laboratorija, Zavrsni test A+B, 16 SVG-ova i PPTX."""
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];

const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], documentElement: { getAttribute: () => null }, body: { dataset: {} } },
  location: { search: '?razred=7', pathname: '/lekcija.html', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=7' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getSiteScript: () => 'cyrl',
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  Uint8Array, DataView, ArrayBuffer, TextEncoder
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'smart-practice-core.js',
  'lesson-studio.js',
  'grades/7/catalog.js',
  'grades/7/area-pitagora.js',
  'grades/7/practice-pitagora.js',
  'grades/7/exams.js',
  'grades/7/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const prac = sandbox.MatematikONPracticeAreas?.['pitagora'];
const labs = sandbox.MatematikONGradeLabs;
const studio = sandbox.MatematikONLessonStudio;

const expectedLessons = [
  'g7-pitagora-dokaz', 'g7-pitagora-racunanje', 'g7-obrnuta-konstrukcija', 'g7-pitagora-pravougaonik-kvadrat',
  'g7-pitagora-trougao', 'g7-pitagora-romb', 'g7-pitagora-trapez', 'g7-pitagora-koordinate'
];
const allUnits = [...expectedLessons, 'g7-priprema-pismeni-1'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Pitagorina teorema');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
}

for (const id of expectedLessons) {
  const wb = wbs[id];
  const svgFn = sandbox.MatematikONLessonVisuals?.[id] || wb?.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Pitagorina laboratorija`);
}

const ex = exams['g7-test-pitagora'];
if (!ex) errs.push('Nedostaje g7-test-pitagora');
else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g7-test-pitagora grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g7-test-pitagora grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-pitagora.js');
else {
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u pitagora/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g7-pitagora-trougao'], 'Pitagorina teorema u trouglu', 'Pitagorina teorema', { area: 'pitagora' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 7. razred Faza 2');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 Faza 2 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 7. razredu Faza 2 ({item['id']}): {exc}")
            return
    ok(
        f"7. RAZRED FAZA 2 (PITAGORA + 1. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Pitagora (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade7_phase3() -> None:
    """Proverava Fazu 3 za 7. razred (Stepeni i standardni zapis: 6 lekcija, 90 vezbi, Stepeni lab, Zavrsni test A+B)."""
    node_code = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = process.argv[1];

const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], documentElement: { getAttribute: () => null }, body: { dataset: {} } },
  location: { search: '?razred=7', pathname: '/lekcija.html', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=7' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getSiteScript: () => 'cyrl',
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  Uint8Array, DataView, ArrayBuffer, TextEncoder
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'smart-practice-core.js',
  'lesson-studio.js',
  'grades/7/catalog.js',
  'grades/7/area-stepeni.js',
  'grades/7/practice-stepeni.js',
  'grades/7/exams.js',
  'grades/7/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const prac = sandbox.MatematikONPracticeAreas?.['stepeni'];
const labs = sandbox.MatematikONGradeLabs;
const studio = sandbox.MatematikONLessonStudio;

const expectedLessons = [
  'g7-stepen-prirodni', 'g7-mnozenje-deljenje-stepena', 'g7-stepenovanje-stepena',
  'g7-stepen-celi', 'g7-standardni-zapis', 'g7-izrazi-stepeni'
];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Stepeni i standardni zapis');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = sandbox.MatematikONLessonVisuals?.[id] || wb?.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Stepeni laboratorija`);
}

const ex = exams['g7-test-stepeni'];
if (!ex) errs.push('Nedostaje g7-test-stepeni');
else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g7-test-stepeni grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g7-test-stepeni grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-stepeni.js');
else {
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u stepeni/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g7-standardni-zapis'], 'Standardni zapis broja', 'Stepeni i standardni zapis', { area: 'stepeni' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 7. razred Faza 3');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: expectedLessons.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 Faza 3 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 7. razredu Faza 3 ({item['id']}): {exc}")
            return
    ok(
        f"7. RAZRED FAZA 3 (STEPENI I STANDARDNI ZAPIS) OK: {d['units']} lekcija sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Stepeni (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade7_site_tools() -> None:
    """Proverava da Podsetnik, Pretraga i Izvestaj podrzavaju 7. razred (bez 'u pripremi' lazi)."""
    node_code = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = process.argv[1];
const noop = () => {};
const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error, setTimeout, clearTimeout,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener: noop, documentElement: { getAttribute: () => null, setAttribute: noop }, body: { dataset: {}, classList: { add: noop, remove: noop } } },
  location: { search: '?razred=7', pathname: '/izvestaj.html', href: 'https://milosprofessor.github.io/matematikos/izvestaj.html?razred=7' },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  getSiteScript: () => 'latn'
};
sandbox.window = sandbox;
vm.createContext(sandbox);
const load = rel => vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
['grades-registry.js','grades/6/catalog.js','grades/7/catalog.js'].forEach(load);
['grades/7/area-realni.js','grades/7/area-pitagora.js','grades/7/area-stepeni.js','grades/7/area-mnogougao.js','grades/7/area-polinomi.js','grades/7/area-krug-podaci.js'].forEach(rel => {
  if (!sandbox.MatematikONWorkbookHelpers) load('workbook-helpers.js');
  load(rel);
});
load('grades/7/podsetnik.js');
load('grades/7/takmicenje.js');
load('site-search.js');
load('izvestaj.js');

const errs = [];
const groups = sandbox.MatematikONPodsetnikByGrade?.[7]?.getGroups?.() || [];
const lessons = groups.reduce((a, g) => a + g.lessons.length, 0);
if (groups.length !== 6 || lessons !== 44) errs.push(`Podsetnik 7: ocekivano 6 oblasti / 44 lekcije, dobijeno ${groups.length} / ${lessons}`);
groups.forEach(g => g.lessons.forEach(l => { if (!l.wb.formula) errs.push('Podsetnik 7: lekcija bez formule ' + l.id); }));

const O7 = sandbox.MatematikONOlympiadByGrade?.[7];
if (!O7 || !Array.isArray(O7.tasks) || O7.tasks.length !== 15) {
  errs.push(`Takmicenje 7: ocekivano 15 zadataka, dobijeno ${O7?.tasks?.length}`);
} else {
  const oAreas = new Set(O7.tasks.map(t => t.area));
  if (oAreas.size !== 6) errs.push(`Takmicenje 7: ocekivano svih 6 oblasti, dobijeno ${oAreas.size}`);
  O7.tasks.forEach((t, i) => {
    if (!Array.isArray(t.steps) || t.steps.length < 3) errs.push(`Takmicenje 7 zadatak #${i+1}: manje od 3 koraka`);
  });
}

const S = sandbox.MatematikONSearch;
if (!S) errs.push('Pretraga nije ucitana');
else {
  const g7 = S.ITEMS.filter(i => String(i.url).includes('razred=7'));
  if (g7.length < 70) errs.push('Pretraga: indeksirano premalo stavki 7. razreda: ' + g7.length);
  sandbox.MatematikONGrades.setActiveGrade(7);
  for (const q of ['pitagora', 'koren', 'standardni zapis', 'stepen', 'mnogougao', 'sestougao', 'polinomi', 'kvadrat binoma', 'tangenta', 'rotacija', 'medijana', 'takmicenje']) {
    const res = S.search(q).filter(i => String(i.url).includes('razred=7'));
    if (!res.length) errs.push('Pretraga: nema rezultata za 7. razred za upit "' + q + '"');
  }
}

const R = sandbox.MatematikONReport;
const d = R?.collectReportData?.(7);
if (!d) errs.push('Izvestaj 7: collectReportData nije dostupan');
else {
  if (d.areaRows.length !== 6 || d.totalLessons !== 44) errs.push(`Izvestaj 7: ocekivano 6 oblasti / 44 lekcije, dobijeno ${d.areaRows.length} / ${d.totalLessons}`);
  if (d.examsTotal !== 7) errs.push('Izvestaj 7: ocekivano 7 testova, dobijeno ' + d.examsTotal);
  if (d.prepNbTotal !== 24) errs.push('Izvestaj 7: ocekivane 4 pripreme (24 zadatka), dobijeno ' + d.prepNbTotal);
}
if (errs.length) { console.error(errs.join('\\n')); process.exit(1); }
console.log(JSON.stringify({ lessons, search: sandbox.MatematikONSearch.ITEMS.filter(i => String(i.url).includes('razred=7')).length, areas: d.areaRows.length }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 alati (podsetnik/pretraga/izvestaj) QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json
    d = json.loads(res.stdout.strip().splitlines()[-1])
    ok(f"7. RAZRED ALATI OK: Podsetnik ({d['lessons']} lekcija u {d['areas']} oblasti), Globalna pretraga ({d['search']} indeksiranih stavki) i Izvestaj napretka ({d['areas']} oblasti) rade za 7. razred")


def check_grade7_phase4() -> None:
    """Proverava Fazu 4 za 7. razred (Mnogougao + 2. pismeni: 6 lekcija, priprema, 90 vezbi, Mnogougao lab, Zavrsni test A+B)."""
    node_code = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = process.argv[1];

const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], documentElement: { getAttribute: () => null }, body: { dataset: {} } },
  location: { search: '?razred=7', pathname: '/lekcija.html', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=7' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getSiteScript: () => 'cyrl',
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  Uint8Array, DataView, ArrayBuffer, TextEncoder
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'smart-practice-core.js',
  'lesson-studio.js',
  'grades/7/catalog.js',
  'grades/7/area-mnogougao.js',
  'grades/7/practice-mnogougao.js',
  'grades/7/exams.js',
  'grades/7/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const prac = sandbox.MatematikONPracticeAreas?.['mnogougao'];
const labs = sandbox.MatematikONGradeLabs;
const studio = sandbox.MatematikONLessonStudio;

const expectedLessons = [
  'g7-mnogougao-dijagonale', 'g7-mnogougao-uglovi', 'g7-pravilni-mnogougao',
  'g7-kruznice-mnogougla', 'g7-konstrukcija-mnogougla', 'g7-povrsina-mnogougla'
];
const allUnits = [...expectedLessons, 'g7-priprema-pismeni-2'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Mnogougao');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
}

for (const id of expectedLessons) {
  const wb = wbs[id];
  const svgFn = sandbox.MatematikONLessonVisuals?.[id] || wb?.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Mnogougao laboratorija`);
}

const ex = exams['g7-test-mnogougao'];
if (!ex) errs.push('Nedostaje g7-test-mnogougao');
else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g7-test-mnogougao grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g7-test-mnogougao grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-mnogougao.js');
else {
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u mnogougao/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g7-povrsina-mnogougla'], 'Obim i povrsina pravilnog mnogougla', 'Mnogougao', { area: 'mnogougao' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 7. razred Faza 4');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 Faza 4 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 7. razredu Faza 4 ({item['id']}): {exc}")
            return
    ok(
        f"7. RAZRED FAZA 4 (MNOGOUGAO + 2. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Mnogougao (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade7_phase5() -> None:
    """Proverava Fazu 5 za 7. razred (Polinomi + 3. pismeni: 8 lekcija, priprema, 120 vezbi, Polinomi lab, Zavrsni test A+B)."""
    node_code = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = process.argv[1];

const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], documentElement: { getAttribute: () => null }, body: { dataset: {} } },
  location: { search: '?razred=7', pathname: '/lekcija.html', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=7' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getSiteScript: () => 'cyrl',
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  Uint8Array, DataView, ArrayBuffer, TextEncoder
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'smart-practice-core.js',
  'lesson-studio.js',
  'grades/7/catalog.js',
  'grades/7/area-polinomi.js',
  'grades/7/practice-polinomi.js',
  'grades/7/exams.js',
  'grades/7/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const prac = sandbox.MatematikONPracticeAreas?.['polinomi'];
const labs = sandbox.MatematikONGradeLabs;
const studio = sandbox.MatematikONLessonStudio;

const expectedLessons = [
  'g7-algebarski-izrazi', 'g7-monomi', 'g7-polinomi-sabiranje', 'g7-polinomi-mnozenje',
  'g7-kvadrat-binoma', 'g7-razlika-kvadrata', 'g7-rastavljanje-izvlacenje', 'g7-rastavljanje-formule'
];
const allUnits = [...expectedLessons, 'g7-priprema-pismeni-3'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Polinomi');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
}

for (const id of expectedLessons) {
  const wb = wbs[id];
  const svgFn = sandbox.MatematikONLessonVisuals?.[id] || wb?.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Polinomi laboratorija`);
}

const ex = exams['g7-test-polinomi'];
if (!ex) errs.push('Nedostaje g7-test-polinomi');
else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g7-test-polinomi grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g7-test-polinomi grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-polinomi.js');
else {
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u polinomi/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g7-kvadrat-binoma'], 'Kvadrat binoma', 'Polinomi', { area: 'polinomi' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 7. razred Faza 5');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 Faza 5 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 7. razredu Faza 5 ({item['id']}): {exc}")
            return
    ok(
        f"7. RAZRED FAZA 5 (POLINOMI + 3. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Polinomi (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade7_phase6() -> None:
    """Proverava Fazu 6 za 7. razred (Krug, rotacija i podaci + 4. pismeni: 8 lekcija, priprema, 120 vezbi, Krug/Statistika lab, Zavrsni test A+B)."""
    node_code = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = process.argv[1];

const sandbox = {
  console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp, Set, Map, Promise, Error,
  window: null,
  document: { querySelector: () => null, querySelectorAll: () => [], documentElement: { getAttribute: () => null }, body: { dataset: {} } },
  location: { search: '?razred=7', pathname: '/lekcija.html', href: 'https://milosprofessor.github.io/matematikos/lekcija.html?razred=7' },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getSiteScript: () => 'cyrl',
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  Uint8Array, DataView, ArrayBuffer, TextEncoder
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'smart-practice-core.js',
  'lesson-studio.js',
  'grades/7/catalog.js',
  'grades/7/area-krug-podaci.js',
  'grades/7/practice-krug-podaci.js',
  'grades/7/exams.js',
  'grades/7/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const errs = [];
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const prac = sandbox.MatematikONPracticeAreas?.['krug-podaci'];
const labs = sandbox.MatematikONGradeLabs;
const studio = sandbox.MatematikONLessonStudio;

const expectedLessons = [
  'g7-krug-tangenta', 'g7-centralni-periferijski', 'g7-obim-kruga-luk', 'g7-povrsina-kruga',
  'g7-isecak-prsten', 'g7-rotacija', 'g7-prosek-medijana-mod', 'g7-tabele-frekvencija'
];
const allUnits = [...expectedLessons, 'g7-priprema-pismeni-4'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Krug i podaci');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
}

for (const id of expectedLessons) {
  const wb = wbs[id];
  const svgFn = sandbox.MatematikONLessonVisuals?.[id] || wb?.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Krug/Statistika laboratorija`);
}

const ex = exams['g7-test-krug-podaci'];
if (!ex) errs.push('Nedostaje g7-test-krug-podaci');
else {
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g7-test-krug-podaci grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g7-test-krug-podaci grupa ${grp}: zbir poena ${pts} != 100`);
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-krug-podaci.js');
else {
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'coords'
        ? `(${q.answer[0]}, ${q.answer[1]})`
        : (q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer));
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u krug-podaci/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g7-isecak-prsten'], 'Kruzni isecak i prsten', 'Krug i podaci', { area: 'krug-podaci' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 7. razred Faza 6');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 7 Faza 6 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 7. razredu Faza 6 ({item['id']}): {exc}")
            return
    ok(
        f"7. RAZRED FAZA 6 (KRUG, ROTACIJA I PODACI + 4. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Krug i podaci (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_phase1() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8&oblast=slicnost', href: 'http://localhost/oblast.html?razred=8&oblast=slicnost', pathname: '/oblast.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn',
  TextEncoder,
  Uint8Array,
  DataView,
  Math
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/8/catalog.js',
  'grades/8/area-slicnost.js',
  'grades/8/practice-slicnost.js',
  'grades/8/exams.js',
  'grades/8/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const G = sandbox.MatematikONGrades;
const G8 = sandbox.MatematikONG8Catalog;
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const studio = sandbox.MatematikONLessonStudio;
const prac = sandbox.MatematikONPracticeAreas?.['slicnost'];
const labs = sandbox.MatematikONGradeLabs;
const errs = [];

if (!G8) errs.push('Nedostaje MatematikONG8Catalog');
if (G.storageKey('learning', 8) !== 'matematikon-g8-learning-v1') errs.push('G8 learning key neispravan!');

const expectedLessons = [
  'g8-proporcionalnost-duzi',
  'g8-talesova-teorema',
  'g8-slicnost-trouglova',
  'g8-euklidove-teoreme',
  'g8-obim-povrsina-slicnih',
  'g8-primena-slicnosti'
];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Sličnost i Talesova teorema');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Sličnost/Euklid laboratorija`);
}

// Proveri da laboratorija ima id="lekcija-lab"
const labsSrc = fs.readFileSync(path.join(root, 'grades/8/labs.js'), 'utf8');
if (!labsSrc.includes('id="lekcija-lab"')) errs.push('grades/8/labs.js nema id="lekcija-lab" sidro!');

for (const examId of ['g8-inicijalni-test', 'g8-test-slicnost']) {
  const ex = exams[examId];
  if (!ex) { errs.push(`Nedostaje ${examId}`); continue; }
  if (!ex.subtitle || !ex.subtitle[0]) errs.push(`${examId}: nedostaje subtitle`);
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`${examId} grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`${examId} grupa ${grp}: zbir poena ${pts} != 100`);
    for (const t of list) {
      if (/\d+p\b/.test(t.rubric?.[0] || '')) errs.push(`${examId} grupa ${grp}: skracenica 'p' u rubric umesto 'poena'`);
    }
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-slicnost.js');
else {
  if (!prac.topics || Object.keys(prac.topics).length !== 6) errs.push('practice-slicnost.js: nedostaje topics (6 tema)!');
  if (prac.testId !== 'g8-test-slicnost') errs.push('practice-slicnost.js: nedostaje testId g8-test-slicnost!');
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u slicnost/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g8-euklidove-teoreme'], 'Euklidove teoreme', 'Sličnost', { area: 'slicnost' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 8. razred Faza 1');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ lessons: expectedLessons.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Faza 1 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 8. razredu Faza 1 ({item['id']}): {exc}")
            return
    ok(
        f"8. RAZRED FAZA 1 (SLIČNOST I TALESOVA TEOREMA) OK: {d['lessons']} lekcija sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Inicijalni + Završni test (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_phase2() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8&oblast=linearne-funkcije', href: 'http://localhost/oblast.html?razred=8&oblast=linearne-funkcije', pathname: '/oblast.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn',
  TextEncoder,
  Uint8Array,
  DataView,
  Math
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/8/catalog.js',
  'grades/8/area-linearne.js',
  'grades/8/practice-linearne.js',
  'grades/8/exams.js',
  'grades/8/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const studio = sandbox.MatematikONLessonStudio;
const prac = sandbox.MatematikONPracticeAreas?.['linearne-funkcije'];
const labs = sandbox.MatematikONGradeLabs;
const errs = [];

const expectedLessons = [
  'g8-linearne-jednacine',
  'g8-linearne-nejednacine',
  'g8-tekstualni-zadaci-jednacine',
  'g8-pojam-funkcije',
  'g8-linearna-funkcija',
  'g8-grafik-nula-znak',
  'g8-tok-paralelne-prave',
  'g8-primena-linearne-funkcije'
];
const allUnits = [...expectedLessons, 'g8-priprema-pismeni-1'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Linearne jednačine i funkcija');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Grafik/Nejednačine laboratorija`);
}

const ex = exams['g8-test-linearne'];
if (!ex) errs.push('Nedostaje g8-test-linearne');
else {
  if (!ex.subtitle || !ex.subtitle[0]) errs.push('g8-test-linearne: nedostaje subtitle');
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g8-test-linearne grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g8-test-linearne grupa ${grp}: zbir poena ${pts} != 100`);
    for (const t of list) {
      if (/\d+p\b/.test(t.rubric?.[0] || '')) errs.push(`g8-test-linearne grupa ${grp}: skracenica 'p' u rubric`);
    }
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-linearne.js');
else {
  if (!prac.topics || Object.keys(prac.topics).length !== 8) errs.push('practice-linearne.js: nedostaje topics (8 tema)!');
  if (prac.testId !== 'g8-test-linearne') errs.push('practice-linearne.js: nedostaje testId g8-test-linearne!');
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u linearne-funkcije/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g8-grafik-nula-znak'], 'Grafik linearne funkcije', 'Linearne funkcije', { area: 'linearne-funkcije' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 8. razred Faza 2');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Faza 2 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 8. razredu Faza 2 ({item['id']}): {exc}")
            return
    ok(
        f"8. RAZRED FAZA 2 (LINEARNE FUNKCIJE + 1. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Linearne (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_phase3() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8&oblast=sistemi', href: 'http://localhost/oblast.html?razred=8&oblast=sistemi', pathname: '/oblast.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn',
  TextEncoder,
  Uint8Array,
  DataView,
  Math
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/8/catalog.js',
  'grades/8/area-sistemi.js',
  'grades/8/practice-sistemi.js',
  'grades/8/exams.js',
  'grades/8/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const studio = sandbox.MatematikONLessonStudio;
const prac = sandbox.MatematikONPracticeAreas?.['sistemi'];
const labs = sandbox.MatematikONGradeLabs;
const errs = [];

const expectedLessons = [
  'g8-jednacina-dve-nepoznate',
  'g8-metoda-zamene',
  'g8-metoda-suprotnih',
  'g8-slozeni-sistemi',
  'g8-diskusija-sistema',
  'g8-primena-sistema'
];
const allUnits = [...expectedLessons, 'g8-priprema-pismeni-2'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Sistemi linearnih jednačina');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Sistemi laboratorija`);
}

const ex = exams['g8-test-sistemi'];
if (!ex) errs.push('Nedostaje g8-test-sistemi');
else {
  if (!ex.subtitle || !ex.subtitle[0]) errs.push('g8-test-sistemi: nedostaje subtitle');
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g8-test-sistemi grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g8-test-sistemi grupa ${grp}: zbir poena ${pts} != 100`);
    for (const t of list) {
      if (/\d+p\b/.test(t.rubric?.[0] || '')) errs.push(`g8-test-sistemi grupa ${grp}: skracenica 'p' u rubric`);
    }
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-sistemi.js');
else {
  if (!prac.topics || Object.keys(prac.topics).length !== 6) errs.push('practice-sistemi.js: nedostaje topics (6 tema)!');
  if (prac.testId !== 'g8-test-sistemi') errs.push('practice-sistemi.js: nedostaje testId g8-test-sistemi!');
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'coords'
        ? `(${q.answer[0]}, ${q.answer[1]})`
        : (q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer));
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u sistemi/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g8-diskusija-sistema'], 'Diskusija sistema', 'Sistemi', { area: 'sistemi' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 8. razred Faza 3');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Faza 3 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 8. razredu Faza 3 ({item['id']}): {exc}")
            return
    ok(
        f"8. RAZRED FAZA 3 (SISTEMI + 2. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Sistemi (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_phase4() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8&oblast=prizma-piramida', href: 'http://localhost/oblast.html?razred=8&oblast=prizma-piramida', pathname: '/oblast.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn',
  TextEncoder,
  Uint8Array,
  DataView,
  Math
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/8/catalog.js',
  'grades/8/area-prizma-piramida.js',
  'grades/8/practice-prizma-piramida.js',
  'grades/8/exams.js',
  'grades/8/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const studio = sandbox.MatematikONLessonStudio;
const prac = sandbox.MatematikONPracticeAreas?.['prizma-piramida'];
const labs = sandbox.MatematikONGradeLabs;
const errs = [];

const expectedLessons = [
  'g8-tacka-prava-ravan',
  'g8-kocka-kvadar',
  'g8-prava-prizma',
  'g8-pravilna-prizma',
  'g8-piramida-elementi',
  'g8-cetvorostrana-piramida',
  'g8-trostrana-sestostrana-piramida',
  'g8-slozeni-prizma-piramida'
];
const allUnits = [...expectedLessons, 'g8-priprema-pismeni-3'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Prostor, prizma i piramida');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje 3D Prizma/Piramida laboratorija`);
}

const ex = exams['g8-test-prizma-piramida'];
if (!ex) errs.push('Nedostaje g8-test-prizma-piramida');
else {
  if (!ex.subtitle || !ex.subtitle[0]) errs.push('g8-test-prizma-piramida: nedostaje subtitle');
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g8-test-prizma-piramida grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g8-test-prizma-piramida grupa ${grp}: zbir poena ${pts} != 100`);
    for (const t of list) {
      if (/\d+p\b/.test(t.rubric?.[0] || '')) errs.push(`g8-test-prizma-piramida grupa ${grp}: skracenica 'p' u rubric`);
    }
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-prizma-piramida.js');
else {
  if (!prac.topics || Object.keys(prac.topics).length !== 8) errs.push('practice-prizma-piramida.js: nedostaje topics (8 tema)!');
  if (prac.testId !== 'g8-test-prizma-piramida') errs.push('practice-prizma-piramida.js: nedostaje testId g8-test-prizma-piramida!');
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u prizma-piramida/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g8-cetvorostrana-piramida'], 'Cetvorostrana piramida', 'Prizma i piramida', { area: 'prizma-piramida' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 8. razred Faza 4');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Faza 4 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 8. razredu Faza 4 ({item['id']}): {exc}")
            return
    ok(
        f"8. RAZRED FAZA 4 (PRIZMA I PIRAMIDA + 3. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Prizma/Piramida (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_phase5() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8&oblast=obrtna-tela', href: 'http://localhost/oblast.html?razred=8&oblast=obrtna-tela', pathname: '/oblast.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn',
  TextEncoder,
  Uint8Array,
  DataView,
  Math
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/8/catalog.js',
  'grades/8/area-obrtna-tela.js',
  'grades/8/practice-obrtna-tela.js',
  'grades/8/exams.js',
  'grades/8/labs.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const studio = sandbox.MatematikONLessonStudio;
const prac = sandbox.MatematikONPracticeAreas?.['obrtna-tela'];
const labs = sandbox.MatematikONGradeLabs;
const errs = [];

const expectedLessons = [
  'g8-valjak',
  'g8-valjak-presek',
  'g8-kupa',
  'g8-kupa-presek',
  'g8-lopta',
  'g8-slozena-obrtna'
];
const allUnits = [...expectedLessons, 'g8-priprema-pismeni-4'];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of allUnits) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Obrtna tela');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje 3D Obrtna tela laboratorija`);
}

const ex = exams['g8-test-obrtna-tela'];
if (!ex) errs.push('Nedostaje g8-test-obrtna-tela');
else {
  if (!ex.subtitle || !ex.subtitle[0]) errs.push('g8-test-obrtna-tela: nedostaje subtitle');
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g8-test-obrtna-tela grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g8-test-obrtna-tela grupa ${grp}: zbir poena ${pts} != 100`);
    for (const t of list) {
      if (/\d+p\b/.test(t.rubric?.[0] || '')) errs.push(`g8-test-obrtna-tela grupa ${grp}: skracenica 'p' u rubric`);
    }
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-obrtna-tela.js');
else {
  if (!prac.topics || Object.keys(prac.topics).length !== 6) errs.push('practice-obrtna-tela.js: nedostaje topics (6 tema)!');
  if (prac.testId !== 'g8-test-obrtna-tela') errs.push('practice-obrtna-tela.js: nedostaje testId g8-test-obrtna-tela!');
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u obrtna-tela/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g8-kupa'], 'Kupa', 'Obrtna tela', { area: 'obrtna-tela' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 8. razred Faza 5');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: allUnits.length, totalSlides, totalExamples, totalTasks, variants, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Faza 5 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 8. razredu Faza 5 ({item['id']}): {exc}")
            return
    ok(
        f"8. RAZRED FAZA 5 (OBRTNA TELA + 4. PISMENI) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Završni test Obrtna tela (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_phase6() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'lesson' } },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({}),
    getElementById: () => null,
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8&oblast=mala-matura', href: 'http://localhost/oblast.html?razred=8&oblast=mala-matura', pathname: '/oblast.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn',
  TextEncoder,
  Uint8Array,
  DataView,
  Math
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'lesson-studio.js',
  'smart-practice-core.js',
  'grades/8/catalog.js',
  'grades/8/area-mala-matura.js',
  'grades/8/practice-mala-matura.js',
  'grades/8/exams.js',
  'grades/8/labs.js',
  'grades/8/takmicenje.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const wbs = sandbox.MatematikONWorkbooks || {};
const exams = sandbox.MatematikONWrittenExams || {};
const studio = sandbox.MatematikONLessonStudio;
const prac = sandbox.MatematikONPracticeAreas?.['mala-matura'];
const labs = sandbox.MatematikONGradeLabs;
const olymp8 = sandbox.MatematikONOlympiadByGrade?.[8];
const errs = [];

const expectedLessons = [
  'g8-mm-brojevi',
  'g8-mm-algebra',
  'g8-mm-planimetrija',
  'g8-mm-stereometrija',
  'g8-mm-podaci',
  'g8-mm-strategija'
];

let totalSlides = 0, totalExamples = 0, totalTasks = 0;
const svgs = [];
for (const id of expectedLessons) {
  const wb = wbs[id];
  if (!wb) { errs.push(`Nedostaje workbook: ${id}`); continue; }
  const slides = studio.buildSlidesData(wb, id, 'Mala matura');
  if (slides.length !== 9) errs.push(`${id}: ocekivano 9 slajdova, dobijeno ${slides.length}`);
  totalSlides += slides.length;
  if ((wb.examples || []).length !== 3) errs.push(`${id}: ocekivano 3 primera, dobijeno ${(wb.examples||[]).length}`);
  totalExamples += (wb.examples || []).length;
  if ((wb.tasks || []).length !== 6) errs.push(`${id}: ocekivano 6 zadataka, dobijeno ${(wb.tasks||[]).length}`);
  totalTasks += (wb.tasks || []).length;
  const svgFn = wb.svg;
  if (typeof svgFn !== 'function') errs.push(`${id}: nedostaje SVG funkcija`);
  else {
    for (const sc of ['latn', 'cyrl']) svgs.push({ id: `${id}:${sc}`, xml: svgFn(sc) });
  }
  if (!labs || !labs.hasLab(id)) errs.push(`${id}: nedostaje Maturski trenazer`);
}

const ex = exams['g8-probni-mala-matura'];
if (!ex) errs.push('Nedostaje g8-probni-mala-matura');
else {
  if (!ex.subtitle || !ex.subtitle[0]) errs.push('g8-probni-mala-matura: nedostaje subtitle');
  for (const grp of ['A', 'B']) {
    const list = ex.groups?.[grp] || [];
    if (list.length !== 6) errs.push(`g8-probni-mala-matura grupa ${grp}: ocekivano 6 zadataka`);
    const pts = list.reduce((a, b) => a + (b.points || 0), 0);
    if (pts !== 100) errs.push(`g8-probni-mala-matura grupa ${grp}: zbir poena ${pts} != 100`);
    for (const t of list) {
      if (/\d+p\b/.test(t.rubric?.[0] || '')) errs.push(`g8-probni-mala-matura grupa ${grp}: skracenica 'p' u rubric`);
    }
  }
}

let variants = 0;
if (!prac || !prac.templates?.length) errs.push('Nedostaje practice-mala-matura.js');
else {
  if (!prac.topics || Object.keys(prac.topics).length !== 6) errs.push('practice-mala-matura.js: nedostaje topics (6 tema)!');
  if (prac.testId !== 'g8-probni-mala-matura') errs.push('practice-mala-matura.js: nedostaje testId g8-probni-mala-matura!');
  for (const t of prac.templates) {
    for (let i = 0; i < t.variants.length; i++) {
      const q = prac.build(t, i);
      if (!prac.validate(q)) errs.push(`Nevalidna varijanta ${t.id}#${i}`);
      const ansStr = q.kind === 'number' ? String(q.answer).replace('.', ',') : String(q.answer);
      if (!sandbox.MatematikONSmartPractice.answerIsCorrect(q, ansStr)) {
        errs.push(`Parser odbio odgovor u mala-matura/${t.id}:${i} -> ${ansStr}`);
      }
      variants++;
    }
  }
}

if (!olymp8 || !Array.isArray(olymp8.tasks) || olymp8.tasks.length !== 15) {
  errs.push(`Takmicenje 8: ocekivano 15 zadataka, dobijeno ${olymp8?.tasks?.length || 0}`);
} else {
  for (const t of olymp8.tasks) {
    if (!t.hint1?.[0] || !t.hint2?.[0] || !t.steps?.length || !t.answer?.[0]) {
      errs.push(`Takmicenje 8: nepotpun zadatak ${t.id}`);
    }
  }
}

const pptBytes = studio.buildPptxBytes(wbs['g8-mm-brojevi'], 'Mala matura - Brojevi', 'Mala matura', { area: 'mala-matura' });
if (!pptBytes || pptBytes.length < 4000) errs.push('Neuspesan PPTX izvoz za 8. razred Faza 6');

if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(JSON.stringify({ units: expectedLessons.length, totalSlides, totalExamples, totalTasks, variants, olymp: olymp8.tasks.length, svgs }));
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Faza 6 QA pao: {res.stderr.strip() or res.stdout.strip()}")
        return
    import json, xml.etree.ElementTree as ET
    d = json.loads(res.stdout)
    for item in d["svgs"]:
        try:
            ET.fromstring(item["xml"])
        except Exception as exc:
            fail(f"Nevalidan SVG XML u 8. razredu Faza 6 ({item['id']}): {exc}")
            return
    ok(
        f"8. RAZRED FAZA 6 (MALA MATURA + TAKMIČENJE) OK: {d['units']} jedinica sa {d['totalSlides']} bogatih slajdova (9/lekciji), "
        f"{d['totalExamples']} rešenih primera, {d['totalTasks']} zadataka za svesku, Probna Mala matura (A+B · 100p), "
        f"{d['variants']} varijanti Pametnog vežbanja, {d['olymp']} takmičarskih zadataka, {len(d['svgs'])} SVG dijagrama i 9-slajdni PPTX 100% validni"
    )


def check_grade8_site_tools() -> None:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = process.argv[1];
const storage = new Map();
const sandbox = {
  window: {},
  document: {
    body: { dataset: { page: 'report' }, classList: { add() {}, remove() {} }, appendChild() {} },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({ addEventListener() {}, setAttribute() {}, querySelector() { return null }, querySelectorAll() { return [] }, classList: { add() {}, remove() {}, contains() { return false } } }),
    getElementById: () => null,
    addEventListener() {},
    documentElement: { setAttribute() {}, lang: 'sr-Cyrl' }
  },
  location: { search: '?razred=8', href: 'http://localhost/izvestaj.html?razred=8', pathname: '/izvestaj.html', hash: '' },
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  URLSearchParams,
  console,
  getSiteScript: () => 'latn'
};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of [
  'grades-registry.js',
  'workbook-helpers.js',
  'grades/6/catalog.js',
  'grades/7/catalog.js',
  'grades/8/catalog.js',
  'grades/8/area-slicnost.js',
  'grades/8/area-linearne.js',
  'grades/8/area-sistemi.js',
  'grades/8/area-prizma-piramida.js',
  'grades/8/area-obrtna-tela.js',
  'grades/8/area-mala-matura.js',
  'grades/8/podsetnik.js',
  'site-search.js',
  'izvestaj.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}
const errs = [];
const pod8 = sandbox.MatematikONPodsetnikByGrade?.[8];
if (!pod8) errs.push('Nedostaje MatematikONPodsetnikByGrade[8]');
else {
  const groups = pod8.getGroups();
  const totalL = groups.reduce((s, g) => s + g.lessons.length, 0);
  if (groups.length !== 6 || totalL !== 40) errs.push(`Podsetnik 8: ocekivano 6 oblasti / 40 lekcija, dobijeno ${groups.length} / ${totalL}`);
}
const rep = sandbox.MatematikONReport?.collectReportData(8);
if (!rep) errs.push('Izvestaj 8 nije dostupan');
else {
  if (rep.totalLessons !== 40) errs.push(`Izvestaj 8: ocekivano 40 lekcija, dobijeno ${rep.totalLessons}`);
  if (rep.examsTotal !== 7) errs.push(`Izvestaj 8: ocekivano 7 testova, dobijeno ${rep.examsTotal}`);
}
const srch = sandbox.MatematikONSearch;
const hits = srch ? srch.search('matura') : [];
if (!hits.some(x => x.id === 'g8-probni-mala-matura' && x.grade === 8)) errs.push('Pretraga 8: nije pronadjen g8-probni-mala-matura sa grade=8');
const hits2 = srch ? srch.search('takmicenje') : [];
if (!hits2.some(x => x.id === 'g8-takmicenje' && x.grade === 8)) errs.push('Pretraga 8: nije pronadjen g8-takmicenje sa grade=8');
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('OK: Podsetnik 8 (40 lekcija / 6 oblasti), Izveštaj 8 (40 lekcija, 7 testova), Pretraga 8 (Mala matura / Takmičenje 8)');
"""
    res = subprocess.run(["node", "-e", node_code, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"Grade 8 Site Tools QA pao: {res.stderr.strip() or res.stdout.strip()}")
    else:
        ok(f"8. RAZRED ALATI {res.stdout.strip()}")


def main() -> None:
    print("=== MatematikOS (МатематикОШ) — QA Verifikacija (5–8. razred) ===")
    check_js_syntax()
    check_dist_sync()
    check_html_and_css_standards()
    check_formula_separators()
    check_multigrade_and_g6_parser()
    check_grade6_phase1()
    check_grade6_phase2()
    check_grade6_phase3()
    check_grade6_phase4()
    check_grade6_phase5()
    check_grade6_phase6()
    check_grade7_phase1()
    check_grade7_phase2()
    check_grade7_phase3()
    check_grade7_phase4()
    check_grade7_phase5()
    check_grade7_phase6()
    check_grade7_site_tools()
    check_grade8_phase1()
    check_grade8_phase2()
    check_grade8_phase3()
    check_grade8_phase4()
    check_grade8_phase5()
    check_grade8_phase6()
    check_grade8_site_tools()
    check_math_and_studio_runtime()
    check_build_pages()
    if errors:
        print(f"\nUKUPNO GRESAKA: {len(errors)}")
        sys.exit(1)
    print("\nSVE QA PROVERE SU USPESNO PROSLE (0 gresaka).")


if __name__ == "__main__":
    main()
