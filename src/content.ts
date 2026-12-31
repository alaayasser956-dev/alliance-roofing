import flat from '@/assets/flat.webp'
import newRoof from '@/assets/new.webp'
import pitched from '@/assets/pitched.webp'
import pointing from '@/assets/pointing.webp'
import repairs from '@/assets/repairs.webp'
import stepBoards from '@/assets/step-boards.webp'
import stepInsulate from '@/assets/step-insulate.webp'
import stepLaminate from '@/assets/step-laminate.webp'
import garden from '@/assets/g-garden.webp'
import hip from '@/assets/g-hip.webp'
import ridge from '@/assets/g-ridge.webp'
import semi from '@/assets/g-semi.webp'
import shop from '@/assets/g-shop.webp'
import slate from '@/assets/g-slate.webp'
import valley from '@/assets/g-valley.webp'
import walkway from '@/assets/g-walkway.webp'
import type { StackingCardItem } from '@/components/ui/stacking-cards'

// Every fact here comes from the current allianceroofingsheffield.co.uk.
export const business = {
  mobile: { label: '07776 418 063', href: 'tel:+447776418063' },
  freephone: { label: '0800 317 678', href: 'tel:0800317678' },
  email: 'dave@allianceroofingsheffield.co.uk',
  address: ['137 Lydgate Lane', 'Sheffield', 'S10 5FN'],
  map: 'https://www.google.com/maps/search/?api=1&query=Alliance+Roofing+137+Lydgate+Lane+Sheffield+S10+5FN',
  reviews: 'https://search.google.com/local/reviews?placeid=ChIJcdBBLLt4eUgRqf4pyG-80mA',
  writeReview: 'https://search.google.com/local/writereview?placeid=ChIJcdBBLLt4eUgRqf4pyG-80mA',
}

export const services: StackingCardItem[] = [
  {
    label: 'Flat roofing',
    title: 'Flat roofs that stay watertight',
    description:
      'GRP fibreglass, rubber or felt for garages, conservatories, balconies and walkways. We survey the roof and quote for free.',
    meta: [
      { label: 'Materials', value: 'GRP, EPDM rubber, liquid rubber, felt' },
      { label: 'Guarantee', value: '20 years' },
    ],
    image: { src: flat, alt: 'Finished black fibreglass flat roof overlooking Sheffield gardens' },
  },
  {
    label: 'New roofs',
    title: 'New roofs, from the plans to the last tile',
    description:
      'New builds, extensions and full re‑roofs. We strip the old roof, fit new breathable felt and laths, then lay your choice of tile or slate.',
    meta: [
      { label: 'Suits', value: 'New builds, extensions, re‑roofs' },
      { label: 'Finish', value: 'Tile or slate' },
    ],
    image: { src: newRoof, alt: 'New stone house with a slate roof' },
  },
  {
    label: 'Roof repairs',
    title: 'Leaks, storm damage and slipped tiles',
    description:
      'From one slate upwards. We find the problem, tell you what it needs and match your existing tiles where we can.',
    meta: [
      { label: 'Also covers', value: 'Flashings, gutters, fascias' },
      { label: 'Guarantee', value: '10 years, insurance backed' },
    ],
    image: { src: repairs, alt: 'Tiled roof with a hole where tiles have slipped' },
  },
  {
    label: 'Pitched roofing',
    title: 'Slating, tiling and leadwork',
    description:
      'New pitched roofs and repairs to old ones, plus the roofline: fascias, soffits, bargeboards, guttering and fall pipes.',
    meta: [
      { label: 'Quote', value: 'Fixed price' },
      { label: 'Guarantee', value: 'In writing, on all our work' },
    ],
    image: { src: pitched, alt: 'Slate roof with a lead dormer, chimney and skylights' },
  },
  {
    label: 'Re-bedding and pointing',
    title: 'Loose ridge tiles, set solid again',
    description:
      'We lift the ridge and hip tiles, clean them and bed them back in fresh mortar. A good option for older and listed buildings.',
    meta: [
      { label: 'Suits', value: 'Ridge and hip tiles' },
      { label: 'Alternative', value: 'Full dry ridge system' },
    ],
    image: { src: pointing, alt: 'Ridge tiles lifted and fresh mortar laid along the hip of a tiled roof' },
  },
]

export const buildSteps = [
  {
    title: 'Insulate',
    body: 'We can pack insulation between the joists. It is worth doing on older buildings and outbuildings you will use as living or office space.',
    photo: { src: stepInsulate, alt: 'Mineral wool insulation packed between roof joists' },
  },
  {
    title: 'Board, with a fall',
    body: 'OSB boards go down with a very slight slope, so rain runs to the gutter. Flat roofs laid without one end up holding water in the middle.',
    photo: { src: stepBoards, alt: 'OSB boards with blue taped joints on a Sheffield garden room' },
  },
  {
    title: 'Laminate',
    body: 'Polyester resin and chopped strand glass matting bond straight to the boards. The result is light, very strong and has no seams.',
    photo: { src: stepLaminate, alt: 'Roofer rolling out glass fibre matting over the boards' },
  },
  {
    title: 'Seal and trim',
    body: 'A topcoat in almost any colour makes it fully waterproof, and a drip edge finishes the sides. Then it is guaranteed for 20 years.',
    photo: { src: flat, alt: 'The same roof finished in glossy black fibreglass' },
  },
]

export const guarantees = [
  { figure: '20 years', text: 'Flat roofs, fully guaranteed.' },
  { figure: '10 years', text: 'Roof repairs, with an insurance backed guarantee.' },
  { figure: 'Fixed price', text: 'A free survey, a written quote, and the price you agreed.' },
]

export const gallery = [
  [
    { src: slate, alt: 'Slates being laid over new timber laths', caption: 'Slating in progress', ratio: '1/1' },
    { src: garden, alt: 'Garden room roof boarded and taped, ready for fibreglass', caption: 'Garden room, boarded out', ratio: '4/3' },
    { src: hip, alt: 'Slate hipped roof with red ridge tiles', caption: 'Hipped slate roof', ratio: '1/1' },
  ],
  [
    { src: flat, alt: 'Finished fibreglass flat roof under a blue sky', caption: 'Fibreglass, finished', ratio: '3/4' },
    { src: ridge, alt: 'Tiled roof with newly bedded hip tiles', caption: 'Tiled hip and ridge', ratio: '1/1' },
    { src: shop, alt: 'Large commercial flat roof with new boards', caption: 'Commercial flat roof', ratio: '4/3' },
  ],
  [
    { src: valley, alt: 'Slate valley between two pitched roofs', caption: 'Slate valley', ratio: '1/1' },
    { src: walkway, alt: 'Long narrow walkway roof with new boards', caption: 'Walkway, boarded out', ratio: '3/4' },
    { src: semi, alt: 'Semi-detached house with a new red tiled roof', caption: 'Semi, re-roofed', ratio: '1/1' },
  ],
]

// Verbatim from the Google reviews on the current site; … marks a cut.
export const reviews = [
  {
    text: 'Completed our job in 3 days working tirelessly, professionally and courteously. … came and quoted when he said he would, fixed price held for 8 months, work done and tidied away this May as promised.',
    name: 'Deborah Hopkinson',
    job: 'Cottage roof re-felted, chimney work',
  },
  {
    text: 'They are incredibly hard working, even in terrible weather, very easy to have around and very tidy. They came when they said they would and stuck to the quoted price.',
    name: 'Liz and John Binham',
    job: 'House re-roofed, S11',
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

export const areas = {
  north: ['Chapeltown', 'Ecclesfield', 'Parson Cross', 'Southey Green', 'Wadsley Bridge', 'Oughtibridge', 'Deepcar', 'Stocksbridge', 'Grenoside'],
  west: ['Fulwood', 'Lodge Moor', 'Ranmoor', 'Crosspool', 'Sandygate', 'Stannington', 'Malin Bridge', 'Rivelin', 'Loxley', 'Wisewood'],
  central: ['Broomhill', 'Crookes', 'Walkley', 'Hillsborough', 'Upperthorpe', 'Sharrow', 'Heeley'],
  east: ['Attercliffe', 'Darnall', 'Handsworth', 'Wybourn', 'Woodhouse'],
  south: ['Dore', 'Totley', 'Bradway', 'Greenhill', 'Lowedges', 'Meadowhead', 'Norton', 'Woodseats', 'Beauchief'],
}
