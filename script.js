// Boot Paper.js
paper.setup(document.getElementById('paper-canvas'));

const randomIn = (min, max) => Math.random() * (max - min) + min;
const clamp01 = (n) => Math.min(1, Math.max(0, n));

const BLEND_MODES = [
  'normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten',
  'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference',
  'exclusion', 'hue', 'saturation', 'color', 'luminosity'
];

const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function randomizeItemStyle(item) {
  item.blendMode = randomPick(BLEND_MODES);
  item.opacity = randomIn(0.7, 1);

  const gradientStops = item.fillColor?.gradient?.stops;
  if (!gradientStops) return;

  gradientStops.forEach(stop => {
    const c = stop.color.clone();
    c.hue = (c.hue + randomIn(0, 360)) % 360;
    if (typeof c.brightness === 'number') {
      c.brightness = clamp01(randomIn(0.6, 1.2));
    } else if (typeof c.lightness === 'number') {
      c.lightness = clamp01(randomIn(0.5, 1.2));
    }
    c.saturation = clamp01(randomIn(0.6, 1.2));
    c.alpha = item.opacity;
    stop.color = c;
  });
}

function randomizeItemPosition(item) {
  const v = paper.view.bounds;
  const b = item.bounds;
  const halfW = b.width / 2;
  const halfH = b.height / 2;
  const minX = v.left + halfW;
  const maxX = v.right - halfW;
  const minY = v.top + halfH;
  const maxY = v.bottom - halfH;
  const x = randomIn(minX, Math.max(minX, maxX));
  const y = randomIn(minY, Math.max(minY, maxY));
  item.position = new paper.Point(x, y);
}

function attachHoverHandlers(root) {
  root.onMouseEnter = function () {
    randomizeItemPosition(root);
    randomizeItemStyle(root);
  };
  if (root.children) {
    root.children.forEach(child => attachHoverHandlers(child));
  }
}

async function loadSVG(url) {
  return new Promise((resolve, reject) => {
    paper.project.importSVG(url, {
      expandShapes: true,
      insert: false,
      onLoad: resolve,
      onError: reject
    });
  });
}

const AUDIO_FILES = [
  './assets/clips/Caravan_In The Land Of Grey & Pink_In The Land Of Grey & Pink_clip1.ogg',
  './assets/clips/Caravan_In The Land Of Grey & Pink_In The Land Of Grey & Pink_clip2.ogg',
  './assets/clips/Caravan_In The Land Of Grey & Pink_In The Land Of Grey & Pink_clip3.ogg',
  './assets/clips/Caravan_In The Land Of Grey & Pink_In The Land Of Grey & Pink_clip4.ogg',
  './assets/clips/ELP_Tarkus_Tarkus_clip1.ogg',
  './assets/clips/ELP_Tarkus_Tarkus_clip2.ogg',
  './assets/clips/ELP_Tarkus_Tarkus_clip3.ogg',
  './assets/clips/ELP_Tarkus_Tarkus_clip4.ogg',
  './assets/clips/Genesis_Selling England by the Pond_Firth of Fifth_clip1.ogg',
  './assets/clips/Genesis_Selling England by the Pond_Firth of Fifth_clip2.ogg',
  './assets/clips/Genesis_Selling England by the Pond_Firth of Fifth_clip3.ogg',
  './assets/clips/Genesis_Selling England by the Pond_Firth of Fifth_clip4.ogg',
  './assets/clips/King Crimson_In the Court of the Crimson King_The Court of the Crimson King_clip1.ogg',
  './assets/clips/King Crimson_In the Court of the Crimson King_The Court of the Crimson King_clip2.ogg',
  './assets/clips/King Crimson_In the Court of the Crimson King_The Court of the Crimson King_clip3.ogg',
  './assets/clips/King Crimson_In the Court of the Crimson King_The Court of the Crimson King_clip4.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Breathe_clip1.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Breathe_clip2.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Breathe_clip3.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Breathe_clip4.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_The Great Gig In the Sky_clip1.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_The Great Gig In the Sky_clip2.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_The Great Gig In the Sky_clip3.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_The Great Gig In the Sky_clip4.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Time_clip1.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Time_clip2.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Time_clip3.ogg',
  './assets/clips/Pink Floyd_The Dark Side of the Moon_Time_clip4.ogg',
  './assets/clips/Polyphia_Playing God_clip1.ogg',
  './assets/clips/Polyphia_Playing God_clip2.ogg',
  './assets/clips/Polyphia_Playing God_clip3.ogg',
  './assets/clips/Polyphia_Playing God_clip4.ogg',
  './assets/clips/Queen_Bohemian Rhapsody_clip1.ogg',
  './assets/clips/Queen_Bohemian Rhapsody_clip2.ogg',
  './assets/clips/Queen_Bohemian Rhapsody_clip3.ogg',
  './assets/clips/Queen_Bohemian Rhapsody_clip4.ogg',
  './assets/clips/The Beatles_Abbey Road_Come Together_clip1.ogg',
  './assets/clips/The Beatles_Abbey Road_Come Together_clip2.ogg',
  './assets/clips/The Beatles_Abbey Road_Come Together_clip3.ogg',
  './assets/clips/The Beatles_Abbey Road_Come Together_clip4.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Day Begins_clip1.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Day Begins_clip2.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Day Begins_clip3.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Day Begins_clip4.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Night_clip1.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Night_clip2.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Night_clip3.ogg',
  './assets/clips/The Moody Blues_Days of Future Passed_The Night_clip4.ogg',
  './assets/clips/Yes_Close to the Edge_Close to the Edge_clip1.ogg',
  './assets/clips/Yes_Close to the Edge_Close to the Edge_clip2.ogg',
  './assets/clips/Yes_Close to the Edge_Close to the Edge_clip3.ogg',
  './assets/clips/Yes_Close to the Edge_Close to the Edge_clip4.ogg',
  './assets/clips/Yes_Fragile_Roundabout_clip1.ogg',
  './assets/clips/Yes_Fragile_Roundabout_clip2.ogg',
  './assets/clips/Yes_Fragile_Roundabout_clip3.ogg',
  './assets/clips/Yes_Fragile_Roundabout_clip4.ogg'
];

const audioOverlay = document.getElementById('audio-overlay');
const playButton = document.getElementById('play-button');
const volumeSlider = document.getElementById('volume-control');
let targetVolume = volumeSlider ? parseFloat(volumeSlider.value || '0.4') : 0.4;

let audioContext = null;
let audio = null;
let gain = null;
let fadeTimerId = null;
let lastIndex = -1;
let audioStarted = false;

function hideAudioOverlay() {
  audioOverlay?.classList.add('hidden');
}

function pickNextIndex() {
  if (AUDIO_FILES.length === 0) return -1;
  const idx = Math.floor(Math.random() * AUDIO_FILES.length);
  if (idx === lastIndex && AUDIO_FILES.length > 1) {
    return (idx + 1) % AUDIO_FILES.length;
  }
  return idx;
}

function clearFadeTimer() {
  if (fadeTimerId) {
    clearTimeout(fadeTimerId);
    fadeTimerId = null;
  }
}

function ensureAudio() {
  if (audioContext) return;
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  audio = new Audio();
  audio.preload = 'auto';
  const mediaSource = audioContext.createMediaElementSource(audio);
  gain = audioContext.createGain();
  gain.gain.value = 0;
  mediaSource.connect(gain);
  gain.connect(audioContext.destination);

  audio.addEventListener('ended', () => {
    clearFadeTimer();
    playRandom();
  });

  audio.addEventListener('play', () => {
    hideAudioOverlay();
  });

  audio.addEventListener('loadedmetadata', () => {

    clearFadeTimer();
    const d = audio.duration;
    if (isFinite(d) && d > 0) {
      const startInMs = Math.max(0, (d - 2) * 1000);
      fadeTimerId = setTimeout(() => fadeTo(0, 2), startInMs);
    }
  });
}

function fadeTo(value, seconds) {
  if (!gain || !audioContext) return;
  const now = audioContext.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(value, now + Math.max(0.001, seconds));
}

async function playRandom() {
  ensureAudio();
  try {
    await audioContext.resume();
  } catch (e) {
    return false;
  }
  const idx = pickNextIndex();
  if (idx < 0) return false;
  lastIndex = idx;
  const src = AUDIO_FILES[idx];
  clearFadeTimer();
  audio.src = encodeURI(src);
  try {
    await audio.play();
  } catch (e) {
    return false;
  }

  fadeTo(targetVolume, 1);
  return true;
}

const START_EVENTS = ['pointerdown', 'keydown', 'touchstart'];

function toggleStartListeners(shouldAttach) {
  START_EVENTS.forEach(type => {
    const method = shouldAttach ? 'addEventListener' : 'removeEventListener';
    window[method](type, startAudioIfNeeded);
  });
}

async function startAudioIfNeeded() {
  if (audioStarted) return;
  audioStarted = true;
  toggleStartListeners(false);
  const started = await playRandom();
  if (!started) {
    audioStarted = false;
    toggleStartListeners(true);
  }
}

toggleStartListeners(true);

if (playButton) {
  playButton.addEventListener('click', (event) => {
    event.stopPropagation();
    startAudioIfNeeded();
  });
}

if (volumeSlider) {
  volumeSlider.addEventListener('input', () => {
    targetVolume = parseFloat(volumeSlider.value || '0');
    fadeTo(targetVolume, 0.1);
  });
}

(async function main() {
  const svg = await loadSVG('./assets/shapes.svg');

  const wiggle = svg.getItem({ name: 'Wiggle' });
  const pink = svg.getItem({ name: 'Pink' });
  const blue = svg.getItem({ name: 'Blue' });
  const tri = svg.getItem({ name: 'Tri' });

  const groups = [
    { item: wiggle || svg, count: 4, scaleMin: 0.4, scaleMax: 0.9 },
    { item: pink, count: 5, scaleMin: 0.25, scaleMax: 0.95 },
    { item: blue, count: 5, scaleMin: 0.25, scaleMax: 0.95 },
    { item: tri, count: 4, scaleMin: 0.5, scaleMax: 1.0 }
  ].filter(g => !!g.item);

  const bounds = paper.view.bounds;

  for (const g of groups) {
    const base = new paper.Group({ insert: false });
    base.addChild(g.item.clone());
    const symbol = new paper.SymbolDefinition(base);

    for (let i = 0; i < g.count; i++) {
      const pt = new paper.Point(
        randomIn(bounds.left, bounds.right),
        randomIn(bounds.top, bounds.bottom)
      );
      const placed = symbol.place(pt);
      placed.scale(randomIn(g.scaleMin, g.scaleMax));
      placed.rotate(randomIn(0, 360));
      placed.opacity = randomIn(0.65, 0.95);
      const item = placed.definition.item.clone();
      item.matrix = placed.matrix.clone();
      placed.remove();
      paper.project.activeLayer.addChild(item);
      attachHoverHandlers(item);
    }
  }

  function onResize() {
    paper.view.viewSize = new paper.Size(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);
  onResize();
})().catch(err => console.error(err));


