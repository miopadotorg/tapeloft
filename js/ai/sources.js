// Where the trained models and their runtimes are downloaded from. Nothing here is loaded until
// someone turns an AI tool on. Versions are pinned so that a download cannot change under the app.
export const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
// Hybrid Transformer Demucs (Meta, MIT), exported to ONNX by the demucs-web project (MIT).
export const DEMUCS = 'https://huggingface.co/timcsy/demucs-web-onnx/resolve/92e33df61cfc9eb820272aaa62d2ef6dcf4d950d/htdemucs_embedded.onnx';
export const DEMUCS_BYTES = 180534758;
// Magenta (Google, Apache 2.0): the library, and its trained melody-over-chords and drum models.
export const MAGENTA = 'https://cdn.jsdelivr.net/npm/@magenta/music@1.23.1/dist/magentamusic.js';
export const CHECKPOINTS = 'https://storage.googleapis.com/magentadata/js/checkpoints/music_rnn/';
// Transformers.js (Apache 2.0) with a small multilingual sentence model (Apache 2.0), used to match
// a description to effects by meaning.
export const TRANSFORMERS = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0/dist/transformers.min.js';
export const SENTENCES = { model: 'Xenova/paraphrase-multilingual-MiniLM-L12-v2', revision: '2c4055b12046f11709e9df2c122e59ffbdc2f900' };
