// Publish: cover art, song details, a release package for a distributor, a video, and sharing.
import { app, engine, buffers, edit, scheduleSave } from './app.js';
import { renderMix } from './engine.js';
import { encodeWav, encodeMp3, zipFiles, saveFile, isHosted } from './files.js';
import { screen } from './screens.js';
import { h, $ } from './dom.js';
import { icon } from './icons.js';

export const GENRE_LIST = ['Pop', 'Hip hop', 'Trap', 'R&B', 'House', 'Electronic', 'Lo-fi', 'Rock', 'Jazz', 'Folk', 'Afrobeat', 'Dangdut', 'Gospel', 'Classical', 'Other'];

const image = (src) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});

// Cover art made from the song's name, for songs without a picture.
function paintCover(canvas, title, artist) {
  const g = canvas.getContext('2d');
  const size = canvas.width;
  let hue = [...title].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 360, 7);
  const fill = g.createLinearGradient(0, 0, size, size);
  fill.addColorStop(0, `hsl(${hue} 80% 52%)`);
  fill.addColorStop(1, `hsl(${(hue + 70) % 360} 75% 22%)`);
  g.fillStyle = fill;
  g.fillRect(0, 0, size, size);
  g.strokeStyle = 'rgb(255 255 255 / .28)';
  g.lineWidth = size / 90;
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.arc(size * 0.78, size * 0.3, (size / 14) * (i + 1), 0, Math.PI * 2);
    g.stroke();
    hue += 9;
  }
  g.fillStyle = '#fff';
  g.textBaseline = 'alphabetic';
  g.font = `700 ${size / 11}px Inter, system-ui, sans-serif`;
  const words = title.split(/\s+/);
  const lines = [''];
  for (const word of words) {
    const next = `${lines[lines.length - 1]} ${word}`.trim();
    if (g.measureText(next).width > size * 0.86 && lines[lines.length - 1]) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  lines.slice(-3).forEach((line, i, all) => g.fillText(line, size * 0.07, size * (artist ? 0.84 : 0.91) - (all.length - 1 - i) * size * 0.1));
  if (artist) {
    g.font = `500 ${size / 22}px Inter, system-ui, sans-serif`;
    g.fillText(artist, size * 0.07, size * 0.92);
  }
}

export const details = () => ({ artist: '', genre: 'Pop', composer: '', releaseDate: '', explicit: false, caption: '', cover: null, ...app.project.release });

export async function coverCanvas(size) {
  const info = details();
  const canvas = h('canvas', { width: size, height: size });
  if (info.cover) canvas.getContext('2d').drawImage(await image(info.cover), 0, 0, size, size);
  else paintCover(canvas, app.project.name, info.artist);
  return canvas;
}
export const canvasBlob = (canvas, type = 'image/jpeg') => new Promise((r) => canvas.toBlob(r, type, 0.9));
const bytesOf = async (blob) => new Uint8Array(await blob.arrayBuffer());

async function releasePackage() {
  const info = details();
  const name = app.project.name || 'song';
  const mix = await renderMix(app.project, buffers);
  const notes = [
    `Track title: ${name}`, `Main artist: ${info.artist}`, `Genre: ${info.genre}`, `Composer: ${info.composer}`,
    `Release date: ${info.releaseDate || 'as soon as possible'}`, `Explicit content: ${info.explicit ? 'yes' : 'no'}`,
    `Tempo: ${app.project.bpm} bpm`, `Length: ${Math.floor(mix.duration / 60)}:${String(Math.round(mix.duration % 60)).padStart(2, '0')}`,
    '', 'Lyrics:', app.project.notes || '(instrumental or not provided)', '',
    'Upload audio.wav and cover.jpg (3000 x 3000) to a music distributor and copy these details into its form.',
    'Only release music you wrote or have the rights to.'
  ].join('\n');
  return zipFiles([
    [`${name}/audio.wav`, encodeWav(mix)],
    [`${name}/cover.jpg`, await bytesOf(await canvasBlob(await coverCanvas(3000)))],
    [`${name}/release.txt`, new TextEncoder().encode(notes)]
  ]);
}

// Record the cover with a moving waveform while the song plays through once.
async function videoFile(onProgress, signal) {
  if (!window.MediaRecorder) throw new Error('This browser cannot record video.');
  const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
    .find((t) => MediaRecorder.isTypeSupported(t));
  if (!type) throw new Error('This browser cannot record video.');
  const mix = await renderMix(app.project, buffers);
  const size = 720;
  const cover = await coverCanvas(size);
  const canvas = h('canvas', { width: size, height: size });
  const g = canvas.getContext('2d');
  const bars = 90;
  const data = mix.getChannelData(0);
  const step = Math.floor(data.length / bars);
  const peaks = Array.from({ length: bars }, (_, i) => {
    let peak = 0;
    for (let j = i * step; j < (i + 1) * step; j += 16) peak = Math.max(peak, Math.abs(data[j]));
    return peak;
  });
  const paint = (done) => {
    g.drawImage(cover, 0, 0);
    g.fillStyle = 'rgb(0 0 0 / .55)';
    g.fillRect(0, size - 130, size, 130);
    peaks.forEach((peak, i) => {
      g.fillStyle = i / bars < done ? '#fff' : 'rgb(255 255 255 / .3)';
      const height = 6 + peak * 90;
      g.fillRect(24 + i * ((size - 48) / bars), size - 65 - height / 2, 5, height);
    });
  };
  engine.wake();
  engine.pause();
  const ctx = engine.ctx;
  const out = ctx.createMediaStreamDestination();
  const source = ctx.createBufferSource();
  source.buffer = mix;
  source.connect(out);
  paint(0);
  const stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...out.stream.getAudioTracks()]);
  const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 2_000_000 });
  const chunks = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const stopped = new Promise((r) => { recorder.onstop = r; });
  recorder.start(500);
  const began = ctx.currentTime;
  source.start();
  await new Promise((resolve) => {
    // A timer, so it keeps going if the tab is in the background.
    const timer = setInterval(() => {
      const done = (ctx.currentTime - began) / mix.duration;
      paint(done);
      onProgress(Math.min(1, done));
      if (done >= 1 || signal.cancelled) { clearInterval(timer); resolve(); }
    }, 33);
  });
  source.stop();
  recorder.stop();
  await stopped;
  stream.getTracks().forEach((t) => t.stop());
  if (signal.cancelled) return null;
  return { blob: new Blob(chunks, { type: type.split(';')[0] }), ext: type.includes('mp4') ? 'mp4' : 'webm' };
}

export async function publishScreen() {
  const info = details();
  const status = h('p', { class: 'meta', role: 'status' });
  const signal = { cancelled: false };
  const body = h('div', { class: 'publish' });
  screen('wide', 'Publish', () => { signal.cancelled = true; }, body);

  const save = (patch) => { app.project.release = { ...details(), ...patch }; scheduleSave(); };
  const preview = h('div', { class: 'cover' });
  const drawCover = async () => preview.replaceChildren(await coverCanvas(440));
  const file = h('input', {
    type: 'file', accept: 'image/*', hidden: true, id: 'cover-file',
    onchange: async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const url = URL.createObjectURL(f);
      try {
        const img = await image(url);
        const side = Math.min(img.width, img.height);
        const canvas = h('canvas', { width: 1000, height: 1000 });
        canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 1000, 1000);
        edit(() => { app.project.release = { ...details(), cover: canvas.toDataURL('image/jpeg', 0.85) }; });
        status.textContent = '';
        drawCover();
      } catch {
        status.textContent = 'That picture could not be read. Use a JPG or PNG.';
      } finally {
        URL.revokeObjectURL(url);
      }
    }
  });

  const field = (label, key, props = {}) => h('label', {}, h('span', {}, label), h('input', {
    id: `release-${key}`, maxlength: 80, value: info[key], ...props,
    onchange: (e) => { save({ [key]: e.target.value.trim() }); if (key === 'artist') drawCover(); }
  }));

  const run = (label, work) => async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    status.textContent = label;
    try {
      const done = await work();
      status.textContent = done ?? 'File ready.';
    } catch (err) {
      console.warn(err);
      status.textContent = err.name === 'AbortError' || err.code === 'declined' ? 'Cancelled.' : err.message;
    } finally {
      button.disabled = false;
    }
  };

  const name = () => app.project.name || 'song';
  body.replaceChildren(
    h('div', { class: 'publish-top' },
      h('div', { class: 'cover-col' }, preview,
        h('button', { class: 'pill', id: 'cover-pick', onclick: () => file.click() }, 'Choose cover art'),
        info.cover && h('button', { class: 'pill', onclick: () => { edit(() => { app.project.release = { ...details(), cover: null }; }); publishScreen(); } }, 'Use generated art'),
        file),
      h('div', { class: 'fields' },
        h('h3', {}, app.project.name),
        field('Main artist', 'artist'),
        h('label', {}, h('span', {}, 'Genre'), h('select', { id: 'release-genre', value: info.genre, onchange: (e) => save({ genre: e.target.value }) },
          ...GENRE_LIST.map((g) => h('option', { value: g }, g)))),
        field('Composer', 'composer'),
        field('Release date', 'releaseDate', { type: 'date' }),
        field('Caption', 'caption', { maxlength: 200 }),
        h('label', {}, h('span', {}, 'Explicit content'), h('input', { type: 'checkbox', checked: info.explicit, onchange: (e) => save({ explicit: e.target.checked }) })))),
    h('div', { class: 'toolbar center' },
      h('button', {
        class: 'pill white', id: 'publish-share', onclick: run('Preparing your song…', async () => {
          const mp3 = await encodeMp3(await renderMix(app.project, buffers));
          const shared = new File([mp3], `${name()}.mp3`, { type: 'audio/mpeg' });
          if (!isHosted() && navigator.canShare?.({ files: [shared] })) {
            try {
              await navigator.share({ files: [shared], title: name() });
              return 'Shared.';
            } catch (err) {
              // Mixing a long song can outlast the tap that allows sharing; save the file instead.
              if (err.name !== 'NotAllowedError') throw err;
            }
          }
          await saveFile(`${name()}.mp3`, mp3);
          return 'The MP3 was saved. Attach it where you want to post it.';
        })
      }, icon('cloud', 16), 'Share'),
      h('button', { class: 'pill', id: 'publish-video', onclick: run('Recording the video. It takes as long as the song.', async () => {
        signal.cancelled = false;
        const video = await videoFile((p) => { status.textContent = `Recording the video… ${Math.round(p * 100)}%`; }, signal);
        if (!video) return 'Cancelled.';
        await saveFile(`${name()}.${video.ext}`, video.blob);
        return 'Video ready.';
      }) }, 'Make video'),
      h('button', { class: 'pill', id: 'publish-package', onclick: run('Building the release package…', async () => {
        await saveFile(`${name()} release.zip`, await releasePackage());
      }) }, 'Release package'),
      h('button', { class: 'pill', id: 'publish-community', onclick: async () => {
        const { communityScreen } = await import('./community.js');
        $('#modal').close();
        communityScreen('publish');
      } }, icon('people', 16), 'Post to community')),
    h('p', { class: 'meta' }, 'Tapeloft does not send music to streaming services itself. The release package holds what a distributor asks for: WAV, 3000 px cover and your details.'),
    status);
  drawCover();
}
