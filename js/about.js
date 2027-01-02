// What this copy of the app is, and who made the parts it builds on.
import { VERSION, SOURCE_URL } from './version.js';
import { screen } from './screens.js';
import { h } from './dom.js';

const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);

export function aboutDialog() {
  screen('', 'About', null,
    h('h3', {}, `Tapeloft ${VERSION}`),
    h('p', {}, 'Free software under the GNU AGPL, version 3 or later. ', link(SOURCE_URL, 'Source code')),
    h('h4', {}, 'Built with work by others'),
    h('ul', { class: 'credits' },
      h('li', {}, 'Recorded instruments: FluidR3 GM soundfont by Frank Wen, rendered by midi-js-soundfonts, ', link('https://creativecommons.org/licenses/by/3.0/', 'CC BY 3.0')),
      h('li', {}, 'More recorded instruments and kits: Versilian Community Sample Library, public domain (CC0)'),
      h('li', {}, 'Fast splitter: Spleeter by Deezer (MIT). Beats and bars: Beat This! by the Institute of Computational Perception, JKU Linz (MIT). Both run with TensorFlow.js (Apache 2.0)'),
      h('li', {}, 'Best splitter: Hybrid Transformer Demucs by Meta (MIT), in the browser by demucs-web (MIT), with guitar and piano exported by StemSplitio (MIT), run with ONNX Runtime (MIT)'),
      h('li', {}, 'AI SongStarter: Magenta by Google (Apache 2.0)'),
      h('li', {}, 'Typeface: Lexend by the Lexend Project Authors (SIL Open Font License)'),
      h('li', {}, 'MP3 export: lamejs, a port of ', link('https://lame.sourceforge.io/', 'LAME'), ' (LGPL). Online features: supabase-js (MIT)')));
}
