# hey-spotify

Voice-controlled CLI to control Spotify playback.

## Features

- Wake word trigger: `hey spotify`
- Voice commands:
  - `play <song name>`
  - `pause` / `stop`
  - `resume` / `continue`
  - `next` / `skip`
  - `previous`
  - `volume <0-100>`
  - `volume up` / `volume down`
  - `now playing`
  - `exit` / `quit`

## Setup

1. Create a Spotify app at https://developer.spotify.com/dashboard.
2. Add redirect URI `http://127.0.0.1:8888/callback` in your app settings.
3. Copy env template:
   - `cp .env.example .env`
4. Fill values in `.env`:
   - `SPOTIPY_CLIENT_ID`
   - `SPOTIPY_CLIENT_SECRET`
   - `SPOTIPY_REDIRECT_URI`

`SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REDIRECT_URI` are also accepted.

## Install

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Note: `PyAudio` may require system packages depending on OS.

## Troubleshooting

- If startup says missing `spotipy`/`rich`/`SpeechRecognition`, install dependencies again:
  - `pip install -r requirements.txt`
- If startup says microphone init failed:
  - check input permissions for your terminal app
  - make sure a working input device is connected
  - list available devices:
    - `python main.py --list-mics`
  - choose a specific device:
    - `python main.py --mic-index 1`
- To debug recognition quickly (without wake word):
  - `python main.py --no-wake-word --voice-debug`
- You can also set a default mic index with env var:
  - `MIC_DEVICE_INDEX=1 python main.py`
- You can set voice language once in `.env` and run normally:
  - `VOICE_LANGUAGE=en-US`
  - then just `python main.py`
- Or override language per run:
  - `python main.py --language en-US`

## Run

```bash
python3 main.py
```

On first run, browser login will open for Spotify auth and a `.cache` token file will be created.
