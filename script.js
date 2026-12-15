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
  { file: 'ScreenShot00001.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00002.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00038.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00018.jpg',           mood: 'mystical' },
  { file: 'ScreenShot00026.jpg',           mood: 'mystical' },
  { file: 'ScreenShot0000000001.jpg',      mood: 'mystical' },
  { file: 'ScreenShot00000dfghfyhjfgh.jpg',mood: 'mystical' },
  { file: 'ScreenShot0002400000.jpg',      mood: 'mystical' },

  // 유적 — Ruins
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
