import chimney from '@/assets/cut/chimneys.webp'
import flatRoof from '@/assets/cut/flat-roof.webp'
import laths from '@/assets/cut/laths.webp'
import roofer from '@/assets/cut/roofer.webp'
import skylights from '@/assets/cut/skylights.webp'
import wornRoof from '@/assets/cut/worn-roof.webp'
import garden from '@/assets/jobs/g-garden.webp'
import hip from '@/assets/jobs/g-hip.webp'
import ridge from '@/assets/jobs/g-ridge.webp'
import semi from '@/assets/jobs/g-semi.webp'
import shop from '@/assets/jobs/g-shop.webp'
import slate from '@/assets/jobs/g-slate.webp'
import valley from '@/assets/jobs/g-valley.webp'
import walkway from '@/assets/jobs/g-walkway.webp'

// Every fact here comes from the current allianceroofingsheffield.co.uk.
// assets/jobs holds the company's own photos. assets/cut is Pexels stock and renders of the 3D house, never shown as finished jobs.
export const business = {
  mobile: { label: '07776 418 063', href: 'tel:+447776418063' },
  freephone: { label: '0800 317 678', href: 'tel:0800317678' },
  email: 'dave@allianceroofingsheffield.co.uk',
  address: ['137 Lydgate Lane', 'Sheffield', 'S10 5FN'],
  map: 'https://www.google.com/maps/search/?api=1&query=Alliance+Roofing+137+Lydgate+Lane+Sheffield+S10+5FN',
  reviews: 'https://search.google.com/local/reviews?placeid=ChIJcdBBLLt4eUgRqf4pyG-80mA',
  writeReview: 'https://search.google.com/local/writereview?placeid=ChIJcdBBLLt4eUgRqf4pyG-80mA',
}

export const problems = [
  {
    job: 'Repair',
    title: 'It’s letting water in',
    body: 'Slipped slates, cracked tiles, storm damage, leaks you can’t trace. We find the cause and match your existing tiles where we can. Repairs carry a 10 year insurance backed guarantee.',
    image: { src: wornRoof, alt: 'Roof with slipped and missing slates and moss' },
    colour: '#cfe6f5',
  },
  {
    job: 'Flat roof',
    title: 'The flat roof’s had it',
    body: 'Garages, extensions, balconies and walkways, laid with a slight fall so water runs off. Choose GRP fibreglass, EPDM rubber, liquid rubber or felt.',
    image: { src: flatRoof, alt: 'Extension with a new flat roof and rooflight' },
    colour: '#b2d852',
  },
  {
    job: 'Chimney or lead',
    title: 'The chimney’s crumbling',
    body: 'New lead flashings round chimneys and valleys, and fresh pointing. Loose ridge tiles are lifted, cleaned and bedded back solid, which suits older and listed houses.',
    image: { src: chimney, alt: 'Brick chimney with lead flashing on a slate roof' },
    colour: '#f3bfa8',
  },
  {
    job: 'Gutters',
    title: 'The gutters are hanging off',
    body: 'Fascias, soffits, bargeboards, guttering and fall pipes in uPVC, in a wide range of styles and colours.',
    image: { src: roofer, alt: 'Roofer fixing the edge trim of a gable' },
    colour: '#cfe6f5',
  },
  {
    job: 'New roof',
    title: 'It needs a whole new roof',
    body: 'Re‑roofs, extensions and new builds. We strip what’s there, fit breathable felt and timber laths, then lay your choice of tile or slate. We can draw up plans too.',
    image: { src: laths, alt: 'Roofer walking across new laths on a stripped roof' },
    colour: '#b2d852',
  },
  {
    job: 'Skylight',
    title: 'I want more light up there',
    body: 'Skylights fitted into slate and tiled roofs, with insulation if the space will be an office or somewhere to live.',
    image: { src: skylights, alt: 'Tiled roof with three skylights' },
    colour: '#f3bfa8',
  },
]

export const layers = [
  { title: 'Rafters', body: 'The timbers that carry everything above them.' },
  { title: 'Felt', body: 'Breathable, so wind and rain stay out and the loft stays dry.' },
  { title: 'Laths', body: 'Every slate and tile hangs from these.' },
  { title: 'Slate or tile', body: 'Your choice, laid course by course.' },
  { title: 'Ridge', body: 'Bedded and pointed, or a complete dry ridge system.' },
]

export const steps = [
  { title: 'Ring or write', body: 'Tell us what’s happening and where you are.' },
  { title: 'We come and look', body: 'The survey is free, and so is the advice.' },
  { title: 'You get a fixed price', body: 'In writing, and it’s the price you pay.' },
  { title: 'We do the work', body: 'Then clear up and leave you a written guarantee.' },
]

/** `w` is each house's width in the street, in rem at full size. */
export const jobs = [
  { src: semi, w: 24, h: 30, alt: 'Semi-detached house with a new red tiled roof', caption: 'Semi, re‑roofed' },
  { src: valley, w: 20, h: 25, alt: 'Slate valley between two pitched roofs', caption: 'Slate valley' },
  { src: shop, w: 33, h: 27, alt: 'Large commercial flat roof with new boards', caption: 'Commercial flat roof, boarded' },
  { src: hip, w: 24, h: 31, alt: 'Slate hipped roof with red ridge tiles', caption: 'Hipped slate roof' },
  { src: walkway, w: 18, h: 28, alt: 'Long narrow walkway roof with new boards', caption: 'Walkway, boarded' },
  { src: garden, w: 30, h: 25, alt: 'Garden room roof boarded and taped, ready for fibreglass', caption: 'Garden room, ready for fibreglass' },
  { src: ridge, w: 22, h: 30, alt: 'Tiled roof with newly bedded hip tiles', caption: 'Hip and ridge tiles' },
  { src: slate, w: 24, h: 26, alt: 'Slates being laid over new timber laths', caption: 'Slating in progress' },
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
