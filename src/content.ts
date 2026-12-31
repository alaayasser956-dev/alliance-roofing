import flashing from '@/assets/photo/flashing.webp'
import gutter from '@/assets/photo/gutter.webp'
import reroof from '@/assets/photo/reroof.webp'
import terrace from '@/assets/photo/terrace.webp'
import wornTiles from '@/assets/photo/worn-tiles.webp'
import flat from '@/assets/jobs/flat.webp'
import garden from '@/assets/jobs/g-garden.webp'
import hip from '@/assets/jobs/g-hip.webp'
import ridge from '@/assets/jobs/g-ridge.webp'
import semi from '@/assets/jobs/g-semi.webp'
import shop from '@/assets/jobs/g-shop.webp'
import slate from '@/assets/jobs/g-slate.webp'
import valley from '@/assets/jobs/g-valley.webp'
import walkway from '@/assets/jobs/g-walkway.webp'

// Every fact here comes from the current allianceroofingsheffield.co.uk.
// assets/jobs holds the company's own photos. assets/photo is Pexels stock, used for atmosphere only.
export const business = {
  mobile: { label: '07776 418 063', href: 'tel:+447776418063' },
  freephone: { label: '0800 317 678', href: 'tel:0800317678' },
  email: 'dave@allianceroofingsheffield.co.uk',
  address: ['137 Lydgate Lane', 'Sheffield', 'S10 5FN'],
  map: 'https://www.google.com/maps/search/?api=1&query=Alliance+Roofing+137+Lydgate+Lane+Sheffield+S10+5FN',
  reviews: 'https://search.google.com/local/reviews?placeid=ChIJcdBBLLt4eUgRqf4pyG-80mA',
  writeReview: 'https://search.google.com/local/writereview?placeid=ChIJcdBBLLt4eUgRqf4pyG-80mA',
}

export const services = [
  {
    title: 'New roofs',
    body: 'New builds, extensions and full re‑roofs. We strip what’s there, fit breathable felt and timber laths, then lay your choice of tile or slate.',
    points: ['Plans drawn up if you need them', 'Tile or slate', 'Dry ridge systems'],
    image: { src: reroof, alt: 'Roofer working across new timber laths on a stripped roof', position: '60% 50%' },
  },
  {
    title: 'Repairs',
    body: 'Slipped slates, cracked tiles, storm damage, leaks you can’t trace. We find the cause and match your existing tiles where we can.',
    points: ['10 year insurance backed guarantee', '24 hour assistance', 'One tile upwards'],
    image: { src: wornTiles, alt: 'Close view of worn, lichen covered roof tiles', position: '50% 50%' },
  },
  {
    title: 'Flat roofs',
    body: 'Garages, extensions, balconies and walkways, laid with a slight fall so water runs off instead of sitting in the middle.',
    points: ['GRP fibreglass', 'EPDM and liquid rubber', 'Felt'],
    image: { src: flat, alt: 'A fibreglass flat roof we finished, overlooking Sheffield gardens', position: '50% 70%' },
  },
  {
    title: 'Slating and tiling',
    body: 'Pitched roofs of every age, from Victorian terraces to new extensions. Extended, re‑laid or put right.',
    points: ['Natural slate', 'Clay and concrete tile', 'Skylights'],
    image: { src: terrace, alt: 'Row of Victorian stone terraced houses with slate gables', position: '60% 40%' },
  },
  {
    title: 'Gutters and roofline',
    body: 'Fascias, soffits, bargeboards, guttering and fall pipes in uPVC, in a wide range of styles and colours.',
    points: ['Fascias and soffits', 'Guttering', 'Fall pipes'],
    image: { src: gutter, alt: 'Rain bouncing off a tiled roof and its gutter', position: '30% 50%' },
  },
  {
    title: 'Leadwork and pointing',
    body: 'New flashings round chimneys and valleys. Loose ridge tiles lifted, cleaned and bedded back solid, which suits listed and older houses.',
    points: ['Flashings and valleys', 'Ridge and hip tiles', 'Listed buildings'],
    image: { src: flashing, alt: 'Metal flashing dressed around the base of a brick chimney', position: '45% 50%' },
  },
]

export const layers = [
  { title: 'Strip', body: 'The old covering comes off, back to the timbers.' },
  { title: 'Felt and lath', body: 'New breathable felt, then timber laths across it.' },
  { title: 'Tile or slate', body: 'Your choice, laid course by course to the ridge.' },
  { title: 'Ridge', body: 'Bedded and pointed, or a complete dry ridge system.' },
]

export const steps = [
  { title: 'Ring or write', body: 'Tell us what’s happening and where you are.' },
  { title: 'We come and look', body: 'The survey is free, and so is the advice.' },
  { title: 'You get a fixed price', body: 'In writing, and it’s the price you pay.' },
  { title: 'We do the work', body: 'Then clear up and leave you a written guarantee.' },
]

export const jobs = [
  { src: garden, alt: 'Garden room roof boarded and taped, ready for fibreglass', caption: 'Garden room, boarded' },
  { src: hip, alt: 'Slate hipped roof with red ridge tiles', caption: 'Hipped slate roof' },
  { src: shop, alt: 'Large commercial flat roof with new boards', caption: 'Commercial flat roof' },
  { src: valley, alt: 'Slate valley between two pitched roofs', caption: 'Slate valley' },
  { src: walkway, alt: 'Long narrow walkway roof with new boards', caption: 'Walkway, boarded' },
  { src: slate, alt: 'Slates being laid over new timber laths', caption: 'Slating in progress' },
  { src: semi, alt: 'Semi-detached house with a new red tiled roof', caption: 'Semi, re‑roofed' },
  { src: ridge, alt: 'Tiled roof with newly bedded hip tiles', caption: 'Hip and ridge tiles' },
]

// Verbatim from the Google reviews and testimonials on the current site; … marks a cut.
export const reviews = [
  {
    text: 'They are incredibly hard working, even in terrible weather, very easy to have around and very tidy. They came when they said they would and stuck to the quoted price.',
    name: 'Liz and John Binham',
    job: 'House re‑roofed, S11',
  },
  {
    text: '… came and quoted when he said he would, fixed price held for 8 months, work done and tidied away this May as promised.',
    name: 'Deborah Hopkinson',
    job: 'Cottage roof re‑felted, chimney work',
  },
  {
    text: 'If you get the wrong one they can do more damage than good … You have to rely on honesty.',
    name: 'Stephen Ridsdale',
    job: 'On finding a good roofer',
  },
  {
    text: 'David was able to view the property and provide options and quotes on the same day I called.',
    name: 'Philip Day',
    job: 'Roof repairs',
  },
  {
    text: 'Such a friendly sheffield chap with a lovely manner and tidy to boot !!',
    name: 'Sarah Hawksworth',
    job: 'Tiles replaced and repaired',
  },
]

export const faqs = [
  { q: 'What does a survey cost?', a: 'Nothing. We come out, look at the roof and give you a fixed price in writing. There’s no obligation.' },
  { q: 'Is my job too small?', a: 'No. We replace single slates and we build complete roofs.' },
  { q: 'Which flat roof material should I choose?', a: 'GRP fibreglass is strong, light and maintenance free. EPDM rubber performs similarly and is kinder to the environment. Felt is the cheapest and still effective. We’ll tell you which suits your roof.' },
  { q: 'What guarantee do I get?', a: 'All our work is guaranteed in writing. Flat roofs are guaranteed for 20 years, and repairs carry a 10 year insurance backed guarantee.' },
  { q: 'Can you match my existing tiles?', a: 'Where a match is available, yes. We style match and replace individual tiles rather than redo a sound roof.' },
  { q: 'Can you insulate the roof as well?', a: 'Yes. We recommend it for older buildings, and for outbuildings you’ll use as an office or living space.' },
]

export const areas = [
  'Stocksbridge', 'Deepcar', 'Oughtibridge', 'Grenoside', 'Chapeltown', 'Ecclesfield', 'Parson Cross', 'Wadsley Bridge',
  'Hillsborough', 'Wisewood', 'Loxley', 'Stannington', 'Rivelin', 'Walkley', 'Crookes', 'Crosspool', 'Sandygate', 'Lodge Moor',
  'Fulwood', 'Ranmoor', 'Broomhill', 'Sharrow', 'Heeley', 'Attercliffe', 'Darnall', 'Handsworth', 'Woodhouse', 'Woodseats',
  'Meadowhead', 'Norton', 'Greenhill', 'Beauchief', 'Bradway', 'Totley', 'Dore',
]
