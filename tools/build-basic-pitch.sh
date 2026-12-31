#!/bin/sh
# Rebuild js/ai/basic-pitch from the npm packages. The splitter's small model (js/ai/fast) uses the same engine. Run from anywhere; needs npm and a connection.
set -e
here=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
cd "$work"
npm init -y >/dev/null
npm install --no-audit --no-fund @spotify/basic-pitch@1.0.1 @tensorflow/tfjs-core@3 @tensorflow/tfjs-converter@3 \
  @tensorflow/tfjs-backend-webgl@3 @tensorflow/tfjs-backend-cpu@3 \
  @tensorflow/tfjs-backend-wasm@3 esbuild >/dev/null
# Only the parts of TensorFlow.js the model uses, and no MIDI file writer.
cat > tfjs.js <<'JS'
export * from '@tensorflow/tfjs-core';
export { loadGraphModel } from '@tensorflow/tfjs-converter';
JS
echo 'export const Midi = null;' > midi.js
cat > entry.js <<'JS'
import '@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops';
import '@tensorflow/tfjs-backend-webgl';
import '@tensorflow/tfjs-backend-cpu';
export { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';
export * as tf from './tfjs.js';
export { BasicPitch } from './node_modules/@spotify/basic-pitch/esm/inference.js';
export { outputToNotesPoly, noteFramesToTime } from './node_modules/@spotify/basic-pitch/esm/toMidi.js';
JS
out="$here/js/ai/basic-pitch"
npx esbuild entry.js --bundle --format=esm --minify --target=es2020 --legal-comments=none \
  --alias:@tensorflow/tfjs=./tfjs.js --alias:@tonejs/midi=./midi.js \
  --banner:js='// Basic Pitch (c) Spotify and TensorFlow.js (c) Google, both Apache 2.0. See LICENSE.txt. Built by tools/build-basic-pitch.sh.' \
  --outfile="$out/engine.js"
cp node_modules/@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm-simd.wasm node_modules/@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm.wasm "$out/"
# The model as a script, so it loads wherever the app's own scripts do.
node -e '
const fs = require("fs");
const dir = "node_modules/@spotify/basic-pitch/model/";
const json = JSON.parse(fs.readFileSync(dir + "model.json"));
const weights = fs.readFileSync(dir + json.weightsManifest[0].paths[0]).toString("base64");
fs.writeFileSync(process.argv[1], `// The Basic Pitch model (c) Spotify, Apache 2.0.\nexport const MODEL = ${JSON.stringify(json)};\nexport const WEIGHTS = "${weights}";\n`);
' "$out/model.js"
{ echo 'Basic Pitch, https://github.com/spotify/basic-pitch-ts, Copyright 2022 Spotify AB'
  echo 'TensorFlow.js, https://github.com/tensorflow/tfjs, Copyright Google LLC'
  echo; cat node_modules/@spotify/basic-pitch/LICENSE; } > "$out/LICENSE.txt"
rm -rf "$work"
ls -l "$out"
