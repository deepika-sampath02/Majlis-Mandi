// Asset helper: resolves to /images/... in dev and ./images/... in the built single file.
export const img = (file) => `${import.meta.env.BASE_URL}images/${file}`

export const ASSETS = {
  platter: 'hero-platter.png',
  // Orbit index 3 starts at the lower-front slot; arrow steps bring indices
  // 2, 1, 0, 5, then 4 to the front to match the hero card sequence.
  foods: [
    'chicken-tikka.webp',
    'al-faham-bbq.webp',
    'chicken-creamy-mandi.webp',
    'food3.webp',
    'green-chilly-mandi.webp',
    'roasted-mutton-mandi.webp',
  ],
  background: 'background.jpg',
}

// One entry per arrow-controlled slide.
export const scenes = [
  {
    id: 'chicken-mandi',
    kicker: 'Traditional favourite',
    word: 'MANDI',
    tag: 'Chicken · Fragrant rice',
    name: 'Chicken Mandi',
    desc: 'Chicken mandi served with fragrant rice and house accompaniments.',
    price: '₹300',
    theme: { light: '#d8462f', base: '#a81f1a', dark: '#5a0a0c', plaid: 'rgba(70,0,0,.40)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#8b1a14' },
  },
  {
    id: 'chicken-creamy-mandi',
    kicker: 'Rich and creamy',
    word: 'CREAM',
    tag: 'Chicken · Cream sauce',
    name: 'Chicken Creamy Mandi',
    desc: 'Chicken mandi finished with a rich, creamy house sauce.',
    price: '₹350',
    theme: { light: '#f2ad33', base: '#c47515', dark: '#6c3907', plaid: 'rgba(95,45,0,.40)', word: '#f7b92f', btnBg: '#ffcc3d', btnFg: '#4a2a05' },
  },
  {
    id: 'al-faham-bbq',
    kicker: 'Charcoal grilled',
    word: 'AL FAHAM',
    tag: 'Smoky BBQ · Charcoal grilled',
    name: 'Al Faham BBQ',
    desc: 'Charcoal-grilled chicken with smoky spices and a bright house dip.',
    price: '₹180',
    theme: { light: '#bd2c3c', base: '#80142a', dark: '#3b0712', plaid: 'rgba(40,0,10,.42)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#7a1226' },
  },
  {
    id: 'chicken-tikka',
    kicker: 'Tandoor charred',
    word: 'TIKKA',
    tag: 'Chicken · Charred spices',
    name: 'Chicken Tikka',
    desc: 'Juicy chicken tikka with smoky char and fresh mint chutney.',
    price: '₹220',
    theme: { light: '#e8793e', base: '#b9481f', dark: '#5e1f0a', plaid: 'rgba(85,22,0,.42)', word: '#fbe3c0', btnBg: '#ffd9a0', btnFg: '#6a2408' },
  },
  {
    id: 'grilled-mutton-mandi',
    kicker: 'Slow roasted',
    word: 'MUTTON',
    tag: 'Mutton · Fragrant rice',
    name: 'Grilled Mutton Mandi',
    desc: 'Slow-roasted mutton served over aromatic mandi rice.',
    price: '₹450',
    theme: { light: '#c9774b', base: '#8f4028', dark: '#43180f', plaid: 'rgba(60,12,0,.42)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#6a2408' },
  },
  {
    id: 'green-chilly-mandi',
    kicker: 'Fresh and spicy',
    word: 'GREEN',
    tag: 'Chicken · Green chilli',
    name: 'Green Chilly Mandi',
    desc: 'Chicken mandi with a lively green chilli flavour.',
    price: '₹350',
    theme: { light: '#d8462f', base: '#a81f1a', dark: '#5a0a0c', plaid: 'rgba(70,0,0,.40)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#8b1a14' },
  },
]
