// =============================================
//  Nav scroll
// =============================================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// =============================================
//  Hero typing effect
// =============================================
const subtitles = ['World Builder', 'Environment Artist', 'Level Designer', 'Unreal Engine Specialist'];
let si = 0, ci = 0, deleting = false;
const subEl = document.getElementById('hero-subtitle');
function type() {
  const cur = subtitles[si];
  if (deleting) {
    subEl.textContent = cur.slice(0, --ci);
    if (ci === 0) { deleting = false; si = (si + 1) % subtitles.length; setTimeout(type, 480); return; }
  } else {
    subEl.textContent = cur.slice(0, ++ci);
    if (ci === cur.length) { deleting = true; setTimeout(type, 2200); return; }
  }
  setTimeout(type, deleting ? 45 : 75);
}
type();

// =============================================
//  Gallery data — mood categories
// =============================================
const MOOD_LABEL = {
  all:      'All',
  village:  '마을',
  nature:   '자연',
  mystical: '신비',
  ruins:    '유적',
  dark:     '어둠',
  cave:     '동굴',
  autumn:   '가을',
};

const IMAGES = [
  // 마을 — Village
  { file: 'ScreenShot00000.jpg',           mood: 'village' },
  { file: 'ScreenShot00016.jpg',           mood: 'village' },
  { file: 'ScreenShot00000111111.jpg',     mood: 'village' },
  { file: 'ScreenShot0000012345687455.jpg',mood: 'village' },
  { file: 'ScreenShot00001875677.jpg',     mood: 'village' },
  { file: 'ScreenShot0000245783.jpg',      mood: 'village' },
  { file: 'ScreenShot000043445.jpg',       mood: 'village' },
  { file: 'ScreenShot1111111111.jpg',      mood: 'village' },
  { file: 'ScreenShot0000199990.jpg',      mood: 'village' },
  { file: 'ScreenShot000067788.jpg',       mood: 'village' },

  // 자연 — Nature
  { file: 'ScreenShot00003.jpg',           mood: 'nature' },
  { file: 'ScreenShot00021.jpg',           mood: 'nature' },
  { file: 'ScreenShot0000267899.jpg',      mood: 'nature' },
  { file: 'ScreenShot00055.jpg',           mood: 'nature' },
  { file: 'ScreenShot000001515.jpg',       mood: 'nature' },
  { file: 'ScreenShot00029111.jpg',        mood: 'nature' },

  // 신비 — Mystical
  { file: 'ScreenShot00005b.jpg',          mood: 'mystical' },
  { file: 'ScreenShot00006b.jpg',          mood: 'mystical' },
  { file: 'ScreenShot00001.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00002.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00038.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00018.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00026.jpg',           mood: 'mystical' },
  { file: 'ScreenShot0000000001.jpg',      mood: 'mystical' },
  { file: 'ScreenShot00000dfghfyhjfgh.jpg',mood: 'mystical' },
  { file: 'ScreenShot0002400000.jpg',      mood: 'mystical' },

  // 유적 — Ruins
  { file: 'ScreenShot00016b.jpg',          mood: 'ruins' },
  { file: 'ScreenShot00012.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00015.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00020.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00028.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00047.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00048.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00049.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00051.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00054.jpg',           mood: 'ruins' },
  { file: 'ScreenShot00000051515.jpg',     mood: 'ruins' },
  { file: 'ScreenShot0000091919.jpg',      mood: 'ruins' },
  { file: 'ScreenShot0000122661.jpg',      mood: 'ruins' },
  { file: 'ScreenShot00001asdfagfa.jpg',   mood: 'ruins' },
  { file: 'ScreenShot00003464.jpg',        mood: 'ruins' },
  { file: 'ScreenShot00005134673.jpg',     mood: 'ruins' },
  { file: 'ScreenShot0000534455.jpg',      mood: 'ruins' },
  { file: 'ScreenShot00034000.jpg',        mood: 'ruins' },
  { file: 'ScreenShot00002gfhdfhgd.jpg',   mood: 'ruins' },

  // 어둠 — Dark / Night
  { file: 'ScreenShot00003b.jpg',          mood: 'dark' },
  { file: 'ScreenShot00011b.jpg',          mood: 'dark' },
  { file: 'ScreenShot00005.jpg',           mood: 'dark' },
  { file: 'ScreenShot00006.jpg',           mood: 'dark' },
  { file: 'ScreenShot00008.jpg',           mood: 'dark' },
  { file: 'ScreenShot00009.jpg',           mood: 'dark' },
  { file: 'ScreenShot000011111113.jpg',    mood: 'dark' },
  { file: 'ScreenShot0000211111.jpg',      mood: 'dark' },
  { file: 'ScreenShot0000048465.jpg',      mood: 'dark' },
  { file: 'ScreenShot000037345456.jpg',    mood: 'dark' },
  { file: 'ScreenShot00011.jpg',           mood: 'dark' },
  { file: 'ScreenShot00056.jpg',           mood: 'dark' },
  { file: 'ScreenShot00021000.jpg',        mood: 'dark' },

  // 동굴 — Cave / Underground
  { file: 'ScreenShot00007.jpg',           mood: 'cave' },
  { file: 'ScreenShot00010.jpg',           mood: 'cave' },
  { file: 'ScreenShot00017.jpg',           mood: 'cave' },
  { file: 'ScreenShot000001234445.jpg',    mood: 'cave' },
  { file: 'ScreenShot00000789451245.jpg',  mood: 'cave' },
  { file: 'ScreenShot000011516145.jpg',    mood: 'cave' },
  { file: 'ScreenShot00004234567.jpg',     mood: 'cave' },

  // 가을 — Autumn
  { file: 'ScreenShot00787878787.jpg',     mood: 'autumn' },
  { file: 'ScreenShot0000123453.jpg',      mood: 'autumn' },
  { file: 'ScreenShot00001asdjkjfaj.jpg',  mood: 'autumn' },
  { file: 'ScreenShot0000051654.jpg',      mood: 'autumn' },
];

// =============================================
//  Build gallery grid
// =============================================
const grid = document.getElementById('gallery-grid');

function buildGrid() {
  grid.innerHTML = '';
  IMAGES.forEach((img, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.mood = img.mood;
    item.dataset.index = i;

    const el = document.createElement('img');
    el.src = `assets/screenshots/${img.file}`;
    el.alt = MOOD_LABEL[img.mood];
    el.loading = 'lazy';
    el.decoding = 'async';

    const overlay = document.createElement('div');
    overlay.className = 'g-overlay';
    const moodTag = document.createElement('span');
    moodTag.className = 'g-mood';
    moodTag.textContent = MOOD_LABEL[img.mood];
    overlay.appendChild(moodTag);

    item.appendChild(el);
    item.appendChild(overlay);
    item.addEventListener('click', () => openLightbox(i));
    grid.appendChild(item);
  });
}

buildGrid();

// =============================================
//  Filter
// =============================================
let currentFilter = 'all';
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFilter();
  });
});

function applyFilter() {
  const items = grid.querySelectorAll('.gallery-item');
  items.forEach(item => {
    const match = currentFilter === 'all' || item.dataset.mood === currentFilter;
    item.classList.toggle('hidden', !match);
  });
}

// filtered list for lightbox navigation
function getVisibleImages() {
  if (currentFilter === 'all') return IMAGES;
  return IMAGES.filter(img => img.mood === currentFilter);
}

// =============================================
//  Lightbox
// =============================================
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbMood   = document.getElementById('lb-mood');
const lbCount  = document.getElementById('lb-count');
const lbBg     = document.getElementById('lb-bg');
const lbClose  = document.getElementById('lb-close');
const lbPrev   = document.getElementById('lb-prev');
const lbNext   = document.getElementById('lb-next');

let lbCurrent = 0;
let lbList    = [];

function openLightbox(globalIndex) {
  lbList = getVisibleImages();
  const img = IMAGES[globalIndex];
  lbCurrent = lbList.indexOf(img);
  if (lbCurrent < 0) lbCurrent = 0;
  showLightboxImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightbox.dataset.mode = 'gallery';
}

function showLightboxImage() {
  const img = lbList[lbCurrent];
  lbImg.src = `assets/screenshots/${img.file}`;
  lbMood.textContent = MOOD_LABEL[img.mood];
  lbCount.textContent = `${lbCurrent + 1} / ${lbList.length}`;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { lbImg.src = ''; }, 300);
}

function prevImage() {
  lbCurrent = (lbCurrent - 1 + lbList.length) % lbList.length;
  showLightboxImage();
}

function nextImage() {
  lbCurrent = (lbCurrent + 1) % lbList.length;
  showLightboxImage();
}

lbClose.addEventListener('click', closeLightbox);
lbBg.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
lbNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   prevImage();
  if (e.key === 'ArrowRight')  nextImage();
});

// touch swipe
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) dx < 0 ? nextImage() : prevImage();
}, { passive: true });

// =============================================
//  Personal Portfolio
// =============================================
const PERSONAL_IMAGES = [
  // Props
  { file: 'woosung-nam-11.jpg',                        cat: 'props',   title: 'Castrol Oil Drum'         },
  { file: '-1.jpg',                                    cat: 'props',   title: 'Blue Barrel'              },
  { file: '-ibc-water-tank.jpg',                       cat: 'props',   title: 'IBC Water Tank'           },
  { file: '-greenbox-renew-4.jpg',                     cat: 'props',   title: 'Military Storage Box'     },
  { file: 'woosung-nam-0817-oil-can4001.jpg',          cat: 'props',   title: 'Military Radio Equipment' },
  { file: 'woosung-nam-tbrender.jpg',                  cat: 'props',   title: 'Military Ammo Crate'      },
  { file: 'woosung-nam-0.jpg',                         cat: 'props',   title: 'Props Collection'         },

  // Modern / Post-Apocalyptic
  { file: 'woosung-nam-post-main-auto5-0424.jpg',      cat: 'modern',  title: 'Post-Apocalyptic City'    },
  { file: 'woosung-nam-2024-08-17-115223.jpg',         cat: 'modern',  title: 'Post-Apocalyptic City'    },
  { file: 'woosung-nam-2024-08-17-1152234.jpg',        cat: 'modern',  title: 'Post-Apocalyptic City'    },
  { file: 'woosung-nam-2024-08-17-1152234000.jpg',     cat: 'modern',  title: 'Post-Apocalyptic City'    },

  // Medieval / Fantasy
  { file: 'woosung-nam-highresscreenshot00004-0-5x.webp', cat: 'medieval', title: 'Medieval Village'    },
  { file: 'woosung-nam-highresscreenshot00006-0-5x.webp', cat: 'medieval', title: 'Medieval Village'    },
  { file: 'woosung-nam-highresscreenshot00015-0-5x.webp', cat: 'medieval', title: 'Medieval Village'    },
  { file: 'woosung-nam-highresscreenshot00017-0-5x.webp', cat: 'medieval', title: 'Medieval Village'    },
  { file: 'woosung-nam-newworld-070-0-75x.jpg',           cat: 'medieval', title: 'New World'           },
];

const CAT_LABEL = { all: 'All', props: 'Props', modern: '현대', medieval: '중세' };

const personalGrid = document.getElementById('personal-grid');
let pLightboxList = [];
let pLightboxCurrent = 0;

const PG_GROUPS = [
  { cat: 'props',    label: 'PROPS' },
  { cat: 'modern',   label: '현대 · ENVIRONMENT' },
  { cat: 'medieval', label: '중세 · ENVIRONMENT' },
];

function makePersonalItem(img, globalIdx) {
  const item = document.createElement('div');
  item.className = 'personal-item';
  item.dataset.cat = img.cat;
  item.dataset.pindex = globalIdx;

  const el = document.createElement('img');
  el.src = `assets/personal/${img.file}`;
  el.alt = img.title;
  el.loading = 'lazy';
  el.decoding = 'async';

  const overlay = document.createElement('div');
  overlay.className = 'pi-overlay';
  const titleEl = document.createElement('span');
  titleEl.className = 'pi-title';
  titleEl.textContent = img.title;
  const catEl = document.createElement('span');
  catEl.className = 'pi-cat';
  catEl.textContent = CAT_LABEL[img.cat];
  overlay.appendChild(titleEl);
  overlay.appendChild(catEl);

  item.appendChild(el);
  item.appendChild(overlay);
  item.addEventListener('click', () => openPersonalLightbox(globalIdx));
  return item;
}

function buildPersonalGrid() {
  personalGrid.innerHTML = '';
  PG_GROUPS.forEach(group => {
    const groupEl = document.createElement('div');
    groupEl.className = 'pg-group';
    groupEl.dataset.group = group.cat;

    const labelWrap = document.createElement('div');
    labelWrap.className = 'pg-label-wrap';
    labelWrap.innerHTML = `
      <span class="pg-label-line-short"></span>
      <span class="pg-label-text">${group.label}</span>
      <span class="pg-label-line-long"></span>`;

    const itemsEl = document.createElement('div');
    itemsEl.className = 'pg-items';

    PERSONAL_IMAGES.forEach((img, idx) => {
      if (img.cat === group.cat) itemsEl.appendChild(makePersonalItem(img, idx));
    });

    groupEl.appendChild(labelWrap);
    groupEl.appendChild(itemsEl);
    personalGrid.appendChild(groupEl);
  });
}

buildPersonalGrid();

// Personal filter
let pCurrentFilter = 'all';
const pFilterBtns = document.querySelectorAll('.pfilter-btn');

pFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    pCurrentFilter = btn.dataset.pfilter;
    applyPersonalFilter();
  });
});

function applyPersonalFilter() {
  personalGrid.querySelectorAll('.pg-group').forEach(group => {
    const items = group.querySelectorAll('.personal-item');
    items.forEach(item => {
      const match = pCurrentFilter === 'all' || item.dataset.cat === pCurrentFilter;
      item.classList.toggle('p-hidden', !match);
    });
    const hasVisible = [...items].some(item => !item.classList.contains('p-hidden'));
    group.style.display = hasVisible ? '' : 'none';
  });
}

// Personal lightbox (reuses main lightbox)
function getPersonalVisible() {
  if (pCurrentFilter === 'all') return PERSONAL_IMAGES;
  return PERSONAL_IMAGES.filter(img => img.cat === pCurrentFilter);
}

function openPersonalLightbox(globalIndex) {
  pLightboxList = getPersonalVisible();
  const img = PERSONAL_IMAGES[globalIndex];
  pLightboxCurrent = pLightboxList.indexOf(img);
  if (pLightboxCurrent < 0) pLightboxCurrent = 0;
  showPersonalLightboxImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightbox.dataset.mode = 'personal';
}

function showPersonalLightboxImage() {
  const img = pLightboxList[pLightboxCurrent];
  lbImg.src = `assets/personal/${img.file}`;
  lbMood.textContent = img.title;
  lbCount.textContent = `${pLightboxCurrent + 1} / ${pLightboxList.length}`;
}

// Override prev/next to handle both modes
function prevImage() {
  if (lightbox.dataset.mode === 'personal') {
    pLightboxCurrent = (pLightboxCurrent - 1 + pLightboxList.length) % pLightboxList.length;
    showPersonalLightboxImage();
  } else {
    lbCurrent = (lbCurrent - 1 + lbList.length) % lbList.length;
    showLightboxImage();
  }
}

function nextImage() {
  if (lightbox.dataset.mode === 'personal') {
    pLightboxCurrent = (pLightboxCurrent + 1) % pLightboxList.length;
    showPersonalLightboxImage();
  } else {
    lbCurrent = (lbCurrent + 1) % lbList.length;
    showLightboxImage();
  }
}
