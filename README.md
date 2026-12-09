# Panamanian Spanish · A1 Speaking Tool

A local-first, speech-only web application for building spoken fluency across a complete **10-unit CEFR A1 Panamanian Spanish (`es-PA`)** curriculum. Powered by a local Python hybrid pronunciation scorer (ASR + phoneme-level Goodness of Pronunciation with Panamanian phonetic rules), spaced-repetition scheduling, and rich progress analytics — all running privately on your machine with zero cloud lock-in.

---

## CEFR A1 Curriculum (`A1.1` – `A1.10`)

The curriculum covers **326 base words & phrases** plus **91 dynamic Numbers & Time drills** (**417 base exam items total**) alongside hundreds of dynamically generated sentence variations, Panamanian Spanish usage notes (*¿qué xopá?*, *a la orden*, *tranque*, *sencillo*, *vuelto*, *lentes*, *Cinta Costera*, *Casco Viejo*, *ustedes*), and custom mnemonics for every item.

| Unit | Topic | Stages | Final Exam (85% to Pass) |
| --- | --- | --- | --- |
| **A1.1** | Greetings | 3 stages (First Words, Politeness & Farewells, Survival & Clarity) | 39 Qs (`34/39`) |
| **A1.2** | Identity & Ser | 3 stages (Pronouns & Names, Origin & *Ser*, Gender/Articles & Work) | 35 Qs (`30/35`) |
| **A1.3** | Numbers & Time | 5 stages (Core 0–100, Dollar Prices, Telling Time, Age & 25 Quantities, Extended 100–2000) | 91 Qs (`78/91`) |
| **A1.4** | Family & Estar | 3 stages (Family & *Tener*, Descriptions with *Ser*, States & Home with *Estar*/*Hay*) | 36 Qs (`31/36`) |
| **A1.5** | Verbs & Routine | 3 stages (Present Action Verbs, Daily Routine & Frequency, *Gustar* & Requests) | 36 Qs (`31/36`) |
| **A1.6** | Food & Shopping | 3 stages (Panamanian Menu Staples, Ordering & Dietary Needs, Bills & Shopping) | 36 Qs (`31/36`) |
| **A1.7** | City & Transit | 3 stages (Places & Directions, Taxis & Bus Rides, Metro, Buses & Hotels) | 36 Qs (`31/36`) |
| **A1.8** | Weather, Health & Plans | 3 stages (Weather & Calendar, Health & Emergencies, Future, Past & Connectors) | 36 Qs (`31/36`) |
| **A1.9** | Questions, Calendar & Details | 3 stages (Questions & Spelling, Months/Dates & Position, Demonstratives/Possessives & Items) | 36 Qs (`31/36`) |
| **A1.10** | Free Time & Conversation | 3 stages (Free Time & Hobbies, Invitations & Plans, Group Verbs & Comparisons) | 36 Qs (`31/36`) |

---

## Key Features

### Speech-First Play & Progression
- **Practice Mode (Unscored Preview)**: Introduces each stage's phrases with clickable word-by-word Spanish audio and full playback controls before Rank-Up begins. Click the top-left **`Practice Mode ✕`** badge to skip Practice Mode for that specific stage (re-enable anytime per stage from **Progression**).
- **Dynamic Rolling-Window Rank-Up**: Evaluates regular stage mastery using a stage-sized rolling window (`N × 2` volume target, `round(N × 1.5)` window, `85%` default accuracy), tunable in **Learning Preferences** with one-click **Recalibrate Topics from Stats**.
- **Base + Optional Variant Prompts**: Only the required base phrase is needed to pass; optional variants are highlighted in pastel yellow, reward full answers with a bonus chime, and track variant accuracy separately in **Extensions** stats.
- **3 Attempts & Silent Yes/No Override**: Spoken questions give up to 3 attempts with audio coaching; after the 3rd miss, the Incorrect screen offers a silent Browser Speech-to-Text `Yes` / `No` override (zero background audio or extra AI scoring calls) in case the recognizer misheard you.
- **Smart Skip Protection**: Consecutive skips trigger progressive cooldowns (2nd skip bans a base item for 10 questions; 3rd+ adds 15 more) with automatic deduplication.

### Full-Coverage Topic Final Exams (85% to Pass)
- **100% Topic Coverage, Zero Repeats**: Every topic's Final Exam draws from a shuffled, non-repeating deck covering **every base word, phrase, or concept across all stages** of that unit (excluding dynamic variations and trashed words).
- **Exam Rules & Controls**: Requires **85%** to pass, allows **3 attempts** per question with hints hidden until the 3rd miss, supports saying **`"correct"`** or clicking **`Correct ✓`** / **`Skip →`**, and excludes skipped questions from reappearing during that test (restored after pass, fail, or retake).
- **Flexible `Retake` vs. `Reset`**: From any topic's settings cog in **Progression**, click **`Retake`** on a completed exam to run a fresh `0/N` exam without losing your `Passed` status, or click **`Reset`** to wipe the stage's completion state and require passing it again.

### Hands-Free Autopilot (`Alt+H`)
- Continuous voice-driven practice loop toggled from the top-right steering-wheel button (`Alt+H`), complete with a slide-out voice command reference (`"skip"`, `"repeat"`, `"slower"`, `"pause"`, plus `"correct"` during exams).

### Targeted Drill Mode
- Focuses on struggling and low-accuracy words across unlocked units with full Play-mode parity (Hands-Free support, 3 attempts, Yes/No override, clickable Spanish audio) and **combined Stats tracking** alongside Play/Exam attempts.
- **Two-Stage 5s → 10s Reveal Timer**: A circular countdown ring fades in the first half of the Spanish translation at `5s` and the full translation at `10s`. Click the ring to pause/unpause the timer.
- **5-Correct Graduation**: Answering a Drill word correctly 5 times triggers a `"Your confidence has grown"` celebration and removes it from Drill until it is missed again in Play.

### Progression Map, Stats & Data Management
- **Progression (`A1.1` – `A1.10`)**: Two-column roadmap with a connected unit rail, horizontal stage stepper, inline Topic Rules, per-stage **`Enable Practice Mode`**, per-unit settings cog (`Take Exam` / `Retake` / `Reset` / `Intros` / `Skip` / `Undo Skip`), row-level audio playback and trash exclusion, plus a full-height **Revision (`< 75%`)** view.
- **Calendar & Stats**: Month/Week calendar with Daily Goal & Time Spent bars, per-day **Exam attempts** (exam name, attempt count, pass/fail status, and percentage scores), **Trends** charts (`Time Spent`, `New Words`, `Pronunciation`), **Mastery Table** (Base, Extensions, and Banned filters), and **Achievements**.
- **Settings & Local Backups**: Collapsible Settings accordions with **Developer Tools** (**Debug Mode** with zero tracking/saving + live **Speech Console**), **Learning Preferences**, and **Data Management** (manual JSON Export/Import/Reset + automatic 10-question background **Auto-Export** to a local folder).

---

## Local AI Pronunciation & TTS Pipeline

The `local-scorer/` FastAPI service (`http://127.0.0.1:8765`) runs locally with hot-reload:
- **ASR Verification** (`faster-whisper`): Checks spoken intent and catches wrong-word utterances.
- **Phoneme-Level GOP Scoring** (`transformers` + `torch` + `panama_g2p.py`): Evaluates pronunciation accuracy with Panamanian Spanish phonetic normalization (e.g., seseo, yeísmo, syllable-final `/s/` lenition) and returns per-word/phoneme coaching tips.
- **Audio Preprocessing** (`audio_utils.py`): High-pass filtering, automatic gain control (AGC), silence trimming, and pause compression (configurable via `local-scorer/config.json`).
- **Neural Panamanian TTS**: Supports `es-PA-MargaritaNeural` and `es-PA-RobertoNeural` (when `edge-tts` is installed) with automatic browser SpeechSynthesis fallback, plus an in-session Browser Speech-to-Text fallback.

---

## Requirements

- **Windows** with **Google Chrome** (recommended for full microphone, Web Speech API, and AudioWorklet support)
- **Python 3.12** (for both the local AI pronunciation server and the static live-reload web server)

---

## Quick Start

### 1. First-Time Setup (Local AI Scorer)
```powershell
cd local-scorer
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 2. Launch the App
From the project root:
```powershell
.\start-local-ai-model.ps1
```

Optional launcher flags:
- `.\start-local-ai-model.ps1 -AppWindow` — Opens Chrome in standalone app-window mode
- `.\start-local-ai-model.ps1 -Minimized` — Starts both server consoles minimized

The launcher automatically:
1. Stops any existing servers on ports `8765`, `8001`, or `8000`
2. Starts the **Local AI Scorer** with hot-reload on `http://127.0.0.1:8765`
3. Starts the **Speech-Only Web App** (with live-reload & `/__export_backup`) on `http://localhost:8001`
4. Opens `http://localhost:8001` in Google Chrome

---

## Keyboard Shortcuts & Voice Commands

| Control | Action |
| --- | --- |
| `Space` (hold & release) | Push-to-Talk recording (in Hands-Free: finish speech / pause & resume) |
| `Esc` | Cancel active recording without submitting |
| `Alt + H` | Toggle Hands-Free Autopilot |
| `"skip"` / `"repeat"` / `"slower"` / `"pause"` | Hands-Free voice commands |
| `"correct"` | Submit current Exam question as correct (voice command in Exam mode) |

---

## Project Structure

```text
Spanish Speaking Tool/
├── start-local-ai-model.ps1   # One-command launcher for scorer, web app & Chrome
├── README.md
├── local-scorer/              # Python FastAPI pronunciation & TTS backend (:8765)
│   ├── server.py              # FastAPI routes (/score, /tts, /health, stats)
│   ├── run_server.py          # Hot-reload Uvicorn entry point
│   ├── asr_checker.py         # faster-whisper Spanish ASR verifier
│   ├── gop_scorer.py          # Wav2Vec2 phoneme-level GOP scorer
│   ├── panama_g2p.py          # Panamanian Spanish phonetic rules & normalization
│   ├── audio_utils.py         # Decoding, high-pass filter, AGC & silence trim
│   ├── coaching.py            # Per-sound pronunciation coaching tips
│   ├── config.json            # Model size, thresholds, DSP & TTS voice settings
│   └── requirements.txt
└── speech-only/               # Local-first ES module web frontend (:8001)
    ├── index.html             # Single-page app shell & modals
    ├── styles.css             # Responsive light/dark UI styling
    ├── app.js                 # Main controller, exam deck, Drill timer & routing
    ├── serve.py               # No-cache static server with /__reload & /__export_backup
    ├── curriculum/            # 10 CEFR A1 units (a1-1..a1-10), fill banks, slot options,
    │                          # structure engine, memory tips & curriculum index
    └── modules/               # Modular ES features (progression, srs, voice-capture,
                               # hands-free, path-view, recap-view, stats-view,
                               # guidebook, achievements, audio, study-timer, state)
```
