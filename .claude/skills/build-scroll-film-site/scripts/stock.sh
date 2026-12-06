#!/usr/bin/env bash
# Free stand-in footage until the Gemini film (chain.py) can be generated.
# Source: Mixkit, Mixkit Stock Video Free License (commercial use, no attribution required).
# Downloads each clip, trims it, and cuts it into the same frame sequences chain.py writes.
set -euo pipefail
cd "$(dirname "$0")/../.."
RAW=tools/video/raw-stock; SEQ=public/seq; mkdir -p "$RAW" "$SEQ"
# name  mixkit-id  start  duration
CLIPS="c1-griddle 16427 0 10
c2-build 16390 0 14
c3-explode 47191 0 14
c4-bite 47110 0 10
c5-pass 11758 0 14"
# one grade for all five so they read as one film: deeper blacks, warmer mids, light grain
GRADE="eq=contrast=1.12:saturation=1.12:gamma=0.96,colorbalance=rs=0.04:gs=0.0:bs=-0.05:rm=0.05:bm=-0.04,vignette=PI/5,noise=alls=6:allf=t"
echo "$CLIPS" | while read -r name id ss dur; do
  src="$RAW/$name.mp4"
  rm -f "$src.part"; [ -f "$src" ] && [ "$(cat "$RAW/$name.id" 2>/dev/null)" = "$id" ] || curl -sfL -o "$src" "https://assets.mixkit.co/videos/$id/$id-1080.mp4" || curl -sfL -o "$src" "https://assets.mixkit.co/videos/$id/$id-720.mp4"
  echo "$id" > "$RAW/$name.id"
  rm -rf "${SEQ:?}/$name"; mkdir -p "$SEQ/$name"
  ffmpeg -nostdin -loglevel error -y -ss "$ss" -t "$dur" -i "$src" -vf "fps=15,scale=1600:-2:flags=lanczos,$GRADE" -q:v 3 "$SEQ/$name/%04d.jpg"
  echo "$name: $(ls "$SEQ/$name" | wc -l | tr -d ' ') frames"
done
python3 -c "
import json,os
m={n:{'frames':len([f for f in os.listdir('$SEQ/'+n) if f.endswith('.jpg')]),'fps':15} for n in ['c1-griddle','c2-build','c3-explode','c4-bite','c5-pass']}
json.dump(m,open('$SEQ/manifest.json','w'),indent=2)"
