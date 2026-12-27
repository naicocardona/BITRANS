#!/usr/bin/env bash
# Instala todo lo necesario para cortar clips. Se puede correr varias veces.
set -e
cd "$(dirname "$0")"

echo "== 1/3 ffmpeg =="
if ! command -v ffmpeg >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    (sudo apt-get update && sudo apt-get install -y ffmpeg) || (apt-get update && apt-get install -y ffmpeg)
  elif command -v brew >/dev/null 2>&1; then
    brew install ffmpeg
  elif command -v winget >/dev/null 2>&1; then
    winget install -e --id Gyan.FFmpeg
  else
    echo "No pude instalar ffmpeg solo. Instálalo desde https://ffmpeg.org/download.html y vuelve a correr esto."; exit 1
  fi
fi
ffmpeg -version | head -1

echo "== 2/3 Python y librerías =="
PY=python3; command -v python3 >/dev/null 2>&1 || PY=python
$PY -m venv .venv 2>/dev/null || true
if [ -f .venv/bin/activate ]; then . .venv/bin/activate; elif [ -f .venv/Scripts/activate ]; then . .venv/Scripts/activate; fi
python -m pip install -q --upgrade pip
python -m pip install -q -r requirements.txt

echo "== 3/3 Modelo de transcripción (Whisper 'small', ~500 MB, solo la primera vez) =="
python -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8'); print('modelo listo')"

echo
echo "LISTO. Pon los videos en ./entrada/ y sigue LEEME.md"
