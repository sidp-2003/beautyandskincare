/* ==========================================================
   Product data + SVG product artwork (no image files needed).
   Replace `art`/`bg` with <img> paths when using real photos.
   ========================================================== */
const PRODUCTS = [
  { id: 1, name: 'Radiance Vitamin C Serum', cat: 'serums', price: 38, old: 48, rating: 4.8, reviews: 1284, tag: 'Bestseller', shape: 'dropper', color: '#ffa94d', bg: ['#ffe8d1', '#ffd1b0'], size: '30 ml', skin: 'Dull, uneven', desc: 'A brightening 15% vitamin C serum with ferulic acid that fades dark spots and gives skin an all-day glow.' },
  { id: 2, name: 'Hydra Boost Hyaluronic Serum', cat: 'serums', price: 34, rating: 4.7, reviews: 932, tag: 'New', shape: 'dropper', color: '#6ec6e6', bg: ['#dff3fb', '#c8e7f6'], size: '30 ml', skin: 'Dry, dehydrated', desc: 'Triple-weight hyaluronic acid plumps and locks in moisture for up to 72 hours.' },
  { id: 3, name: 'Velvet Cloud Moisturiser', cat: 'moisturisers', price: 42, rating: 4.9, reviews: 2011, tag: 'Bestseller', shape: 'jar', color: '#f08fb0', bg: ['#ffe3ec', '#ffcfdf'], size: '50 ml', skin: 'All skin types', desc: 'A whipped, cloud-soft cream with ceramides and squalane that strengthens the skin barrier.' },
  { id: 4, name: 'Dewy Day SPF 50 Fluid', cat: 'sun-care', price: 29, old: 35, rating: 4.6, reviews: 744, tag: 'Sale', shape: 'tube', color: '#ffd24d', bg: ['#fff4cc', '#ffe9a3'], size: '50 ml', skin: 'All skin types', desc: 'Lightweight, invisible broad-spectrum SPF 50 with no white cast and a dewy finish.' },
  { id: 5, name: 'Calm Cica Gel Cleanser', cat: 'cleansers', price: 24, rating: 4.7, reviews: 856, shape: 'pump', color: '#8fd1a5', bg: ['#e0f5e7', '#c8ebd3'], size: '150 ml', skin: 'Sensitive', desc: 'A gentle gel cleanser with centella asiatica that removes impurities without stripping.' },
  { id: 6, name: 'Rose Quartz Night Cream', cat: 'moisturisers', price: 52, rating: 4.8, reviews: 612, tag: 'New', shape: 'jar', color: '#e2557b', bg: ['#ffdfe8', '#ffc2d3'], size: '50 ml', skin: 'Mature, dry', desc: 'A rich overnight cream with bakuchiol and rose extract that smooths and repairs while you sleep.' },
  { id: 7, name: 'Glow Peel Exfoliating Toner', cat: 'serums', price: 31, rating: 4.5, reviews: 498, shape: 'pump', color: '#c9b6f2', bg: ['#ece4fc', '#dccdf8'], size: '120 ml', skin: 'Oily, congested', desc: 'A 7% AHA/PHA toner that polishes away dullness and refines pores in just a few weeks.' },
  { id: 8, name: 'Barrier Repair Body Butter', cat: 'body', price: 27, old: 32, rating: 4.7, reviews: 389, tag: 'Sale', shape: 'jar', color: '#d9a066', bg: ['#f8e6d0', '#f0d2ae'], size: '200 ml', skin: 'All skin types', desc: 'Shea and cocoa butter blended with oat lipids for 48-hour body hydration.' },
  { id: 9, name: 'Berry Burst Lip Treatment', cat: 'body', price: 16, rating: 4.9, reviews: 1530, tag: 'Bestseller', shape: 'tube', color: '#c93e66', bg: ['#ffdbe4', '#ffc0d0'], size: '15 ml', skin: 'All', desc: 'A glossy overnight lip mask with peptides and berry oils for soft, plump lips.' },
  { id: 10, name: 'Clay Detox Pore Mask', cat: 'masks', price: 26, rating: 4.6, reviews: 701, shape: 'jar', color: '#8f7f73', bg: ['#eee6df', '#ddd1c7'], size: '75 ml', skin: 'Oily, combination', desc: 'Kaolin and bentonite clay with charcoal draw out oil and impurities in 10 minutes.' },
  { id: 11, name: 'Bright Eyes Caffeine Cream', cat: 'moisturisers', price: 33, rating: 4.5, reviews: 432, tag: 'New', shape: 'tube', color: '#7aa3e0', bg: ['#e0ebfb', '#cbdcf6'], size: '15 ml', skin: 'All', desc: 'A cooling eye cream with caffeine and niacinamide that depuffs and brightens dark circles.' },
  { id: 12, name: 'Overnight Jelly Sleep Mask', cat: 'masks', price: 36, rating: 4.8, reviews: 815, shape: 'jar', color: '#a98cf0', bg: ['#e8e0fb', '#d6c9f7'], size: '60 ml', skin: 'Dull, tired', desc: 'A bouncy jelly mask that melts into skin and works overnight for a fresh-faced morning.' }
];

const CATEGORIES = [
  { slug: 'serums', name: 'Serums', count: 3, shape: 'dropper', color: '#ffa94d', bg: ['#ffe8d1', '#ffd1b0'] },
  { slug: 'moisturisers', name: 'Moisturisers', count: 3, shape: 'jar', color: '#f08fb0', bg: ['#ffe3ec', '#ffcfdf'] },
  { slug: 'cleansers', name: 'Cleansers', count: 1, shape: 'pump', color: '#8fd1a5', bg: ['#e0f5e7', '#c8ebd3'] },
  { slug: 'sun-care', name: 'Sun Care', count: 1, shape: 'tube', color: '#ffd24d', bg: ['#fff4cc', '#ffe9a3'] }
];

/* ---- SVG artwork generator ---- */
let _uid = 0;
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = v => Math.max(0, Math.min(255, v + amt));
  return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => c(v).toString(16).padStart(2, '0')).join('');
}
function productSVG(shape, color) {
  const id = 'g' + (++_uid);
  const dark = shade(color, -35), light = shade(color, 45);
  const defs = `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${dark}"/><stop offset=".45" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>`;
  const shine = '<rect x="0" y="0" width="0" height="0"/>';
  const cap = '#2a1f26';
  const label = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" opacity=".9"/><rect x="${x + 8}" y="${y + 10}" width="${w - 16}" height="5" rx="2.5" fill="${dark}"/><rect x="${x + 8}" y="${y + 22}" width="${(w - 16) * .6}" height="4" rx="2" fill="${color}" opacity=".6"/>`;
  let body = '';
  if (shape === 'dropper') body = `<rect x="52" y="6" width="26" height="34" rx="12" fill="${cap}"/><rect x="46" y="38" width="38" height="14" rx="3" fill="#d9c9a8"/><rect x="26" y="52" width="78" height="130" rx="16" fill="url(#${id})"/>${label(36, 92, 58, 56)}<rect x="34" y="60" width="8" height="100" rx="4" fill="#fff" opacity=".35"/>`;
  else if (shape === 'jar') body = `<rect x="14" y="40" width="102" height="34" rx="10" fill="${cap}"/><rect x="14" y="40" width="102" height="8" rx="4" fill="#fff" opacity=".18"/><rect x="18" y="72" width="94" height="94" rx="18" fill="url(#${id})"/>${label(30, 96, 70, 48)}<rect x="26" y="80" width="8" height="76" rx="4" fill="#fff" opacity=".35"/>`;
  else if (shape === 'pump') body = `<rect x="50" y="4" width="40" height="12" rx="6" fill="${cap}"/><rect x="60" y="14" width="12" height="26" fill="${cap}"/><rect x="38" y="38" width="54" height="16" rx="5" fill="${cap}"/><rect x="24" y="54" width="82" height="130" rx="18" fill="url(#${id})"/>${label(34, 96, 62, 56)}<rect x="32" y="62" width="8" height="108" rx="4" fill="#fff" opacity=".35"/>`;
  else body = `<path d="M30 20 h70 l-6 16 h-58 z" fill="${cap}"/><path d="M34 36 h62 l6 150 q0 6 -6 6 h-62 q-6 0 -6 -6 z" fill="url(#${id})"/>${label(40, 96, 50, 60)}<rect x="40" y="46" width="7" height="130" rx="3.5" fill="#fff" opacity=".35"/>`;
  return `<svg viewBox="0 0 130 196" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${body}</svg>`;
}
const bgGrad = bg => `linear-gradient(145deg, ${bg[0]}, ${bg[1]})`;
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const money = n => '$' + n.toFixed(2);
