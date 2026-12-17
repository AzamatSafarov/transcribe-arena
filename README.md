# Transcribe Arena

A comparison interface for speech-recognition models: **67 models, 13 families, 103 languages**, ranked per cluster instead of one overloaded chart.

<img src="assets/screenshot.png" alt="Transcribe Arena - ranked cluster of streaming ASR models" width="100%">

## What it does

- **Clusters, not one leaderboard.** Streaming and live transcription, multilingual, translation, lightweight / on-device, quality-first - each cluster ranks only the models that actually qualify for it.
- **A page per model.** Architecture, base model, licence, parameter count, language list, file formats, speed and accuracy, with a link to the model on Hugging Face.
- **Tradeoff map.** Speed against accuracy, bubble size for language coverage, so the shape of the field is visible before any ranking number.
- **English and Russian interface**, EN by default.

## Where the data comes from

`data/models.js` is generated from the upstream Handy catalogue (`cjpais/Handy`, `src-tauri/src/catalog/catalog.json`) by `scripts/sync_handy_catalog.py`. The sync writes the model list plus its own header: source URL, generation time, model count.

| Field | Meaning |
|---|---|
| `accuracy_score`, `speed_score` | shipped with the catalogue, 0-100 |
| `overall_score` | weighted composite: accuracy 0.58, speed 0.22, language coverage 0.20 |
| `language_count`, `languages` | as declared upstream |
| `license`, `huggingface_url` | as declared upstream |

**The arena ranks; it does not benchmark.** No inference was run to produce these numbers - they are inherited from the catalogue and combined by the formula above. Treat the page as a map of what exists and how it compares on paper, not as a verdict on accuracy.

Families covered: canary, cohere, fun, gigaam, granite, medasr, moonshine, nemotron, parakeet, qwen3, sensevoice, voxtral, whisper.

## Run it

No build step, no backend, no dependencies.

```sh
python -m http.server 8901 --bind 127.0.0.1
# open http://127.0.0.1:8901
```

Refresh the catalogue:

```sh
python scripts/sync_handy_catalog.py
```

## Layout

```
index.html                 leaderboards, clusters, tradeoff map
model.html                 single model profile
app.js                     rendering, ranking, filters
model.js                   profile page logic
styles.css                 the whole design system
data/models.js             catalogue, generated
data/models.json           same data as JSON
data/summary.json          counts used on the landing page
scripts/sync_handy_catalog.py
```

## Status

Prototype, kept deliberately front-end only. Scores are inherited (see above); the interface is the part that is mine.

## Licence

MIT for the code. The catalogue data belongs to its upstream project and keeps its own licence.

---

Built by [Azamat Safarov](https://github.com/AzamatSafarov)
