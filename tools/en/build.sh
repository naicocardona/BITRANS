#!/bin/bash
# Arma un film de «Who Pockets That?»: build.sh <film.js> <words.json> <carpeta> [motor: lib|pixel|iso]
set -e; D=$(cd "$(dirname "$0")" && pwd); M=${4:-lib}; mkdir -p "$3"; cp $D/$M.js $D/fonts/*.woff2 "$3/"; cp "$1" "$3/film.js"
python3 -c "import json,sys;print('const DATA='+json.dumps(json.load(open(sys.argv[1])))+';const CAL='+open(sys.argv[2]).read()+';')" "$2" $D/california.json > "$3/data.js"
echo "<!doctype html><meta charset=utf-8><body><script src=data.js></script><script src=$M.js></script><script src=film.js></script>" > "$3/film.html"
