# Water Quality Academy

A GitHub Pages-compatible study website for the 2027 Science Olympiad Division C Water Quality event.

## Features in this starter build

- Four learning sections weighted to the official event: Ecology 30%, Reef Identification 30%, Water Monitoring 30%, Salinometer Testing 10%.
- Micro-lessons with completion tracking.
- Immediate-feedback multiple-choice practice.
- Adaptive question prioritization based on missed answers.
- Spaced repetition queue and flashcard mode.
- Species reference for the organisms listed in the 2027 event rules.
- Species photo retrieval from the public iNaturalist taxon API when a suitable taxon photo is available.
- Timed practice exam.
- Salinity, dilution, unit conversion, and percent-error calculators.
- Sample water-quality data interpretation.
- Progress analytics and JSON export.
- Local browser saving; optional Firebase Authentication + Firestore sync.

## Run locally

Because this project uses JavaScript modules, serve the folder over HTTP rather than opening `index.html` directly.

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`.
5. Save and wait for the deployment URL.

No build step is required.

## Enable cloud accounts

Follow [FIREBASE_SETUP.md](FIREBASE_SETUP.md). Until Firebase is configured, the application works in guest mode and saves progress in the current browser.

## Content and accuracy notes

- The event structure, score weights, team/time/equipment requirements, named organism groups, and salinometer requirements are taken from the uploaded 2027 event rules.
- The curriculum includes content visible in the uploaded 2027 starter pack, including TEK, coral life cycle and zones, reef health indicators and threats, water-quality parameter summaries, and sample exam concepts.
- Some uploaded starter-pack pages are image-only. This initial version does not claim to be a verbatim transcription of all 135 pages. Compare all content with your complete packet and expand the data files before treating this as an exhaustive textbook.
- The species list follows the event rule names, including the rule's spelling “Baramundi cod”. Verify nomenclature with your event materials.
- The iNaturalist API is an external source. Photos may be absent, may represent a different species within a broad group, or may change over time. Confirm the organism label and image before using a photo as a test item. The trainer is a study aid, not a guaranteed image-verified exam bank.
- The sample dataset in Data Interpretation is fictional and is explicitly labeled as training data.
- The calculators use basic formulas. Follow event instructions and units when solving competition problems.

## Repository structure

```text
index.html
css/styles.css
js/app.js
js/firebase-config.js
data/curriculum.js
data/questions.js
data/species.js
firestore.rules
FIREBASE_SETUP.md
README.md
```

## License

Study content assembled for personal educational use. Review the licenses and attribution requirements for any third-party photographs before redistribution.


## Expanded lesson reader

Each of the 39 lessons now includes several explanatory paragraphs, a dedicated Vocabulary tab with key terms and definitions, and browser-based Read aloud, Pause/Resume, and Stop controls. Read aloud uses the learner's browser speech synthesis voices; voice availability and pronunciation vary by browser and device. No audio files or external text-to-speech service are required.
