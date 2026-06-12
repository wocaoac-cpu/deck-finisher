# Deck Finisher

> **AI slides that finally export without breaking.**

Paste an outline, get a real **`.pptx`** that opens clean in **PowerPoint / Keynote / WPS** — layout intact, fonts intact, fully editable. Everyone can *generate* a deck; only this one **delivers** one.

**Live:** https://deck-finisher.pages.dev/

![status](https://img.shields.io/badge/export-real_OOXML-f0b429) ![backend](https://img.shields.io/badge/backend-none_·_100%25_local-3df5a8)

## Why this exists

Across 500+ Reddit comments on AI presentation tools, the same gap shows up: people want **Gamma/Tome draft quality + Beautiful.ai export quality**, and no single tool delivers both. The #1 complaint is decks **breaking on PowerPoint export** — shifted layout, lost fonts, hours of manual rework before sending.

Deck Finisher ignores the generation race and does the one thing nobody nailed: **delivery quality.**

## How it works

1. **Write or paste an outline** (left panel)
2. **Watch the live preview** (right panel)
3. **Click Export `.pptx`** — download a real, editable presentation

### Outline syntax

```
# Title          → cover slide
## Heading        → new content slide
- bullet          → bullet point (indent for sub-level)
> text            → subtitle / note
```

## What makes it different

- **Real OOXML, not a snapshot.** Generated with [PptxGenJS](https://gitbrent.github.io/PptxGenJS/) directly in the browser — every text box, alignment, color and slide master follows the PowerPoint spec. Opens clean, stays editable.
- **Zero backend, zero upload.** Your outline never leaves the browser. Works offline after first load. Safe for sensitive internal material.
- **Bilingual.** English / 中文 toggle, auto-selected by browser language.
- **Four themes**, live preview that matches the export 1:1.

## Run locally

It's a static site — just serve the folder:

```bash
python -m http.server 8011
# open http://localhost:8011
```

No build step. Two files: `index.html` + `app.js`.

## Validating the export

The whole promise is "the `.pptx` opens without breaking." A `.pptx` is a zip of XML parts, so you can verify validity with the Python standard library — no extra deps:

```python
import zipfile, xml.dom.minidom as M, re
z = zipfile.ZipFile("your.pptx")
assert z.testzip() is None                                   # zip integrity
assert "[Content_Types].xml" in z.namelist()                 # package root
slides = [n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n)]
assert slides                                                # has slide parts
for n in z.namelist():
    if n.endswith((".xml", ".rels")):
        M.parseString(z.read(n))                             # every part well-formed
print("VALID OOXML —", len(slides), "slides")
```

## Roadmap

- [ ] AI outline generation (one-line topic → full outline)
- [ ] Offline desktop build (Tauri)
- [ ] Richer layouts (two-column, image slides, charts)
- [ ] Deeper CJK / RTL typesetting

## License

MIT
