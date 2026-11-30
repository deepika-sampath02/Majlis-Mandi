// Asset helper: resolves to /images/... in dev and ./images/... in the built single file.
export const img = (file) => `${import.meta.env.BASE_URL}images/${file}`

export const ASSETS = {
  platter: 'hero-platter.png',
  foods: ['food2.webp', 'food3.webp', 'food4.webp', 'food2.webp', 'food3.webp', 'food4.webp'],
  background: 'background.jpg',
}

// One entry per "slide". Scrolling moves through them in order.
// Prices and copy are placeholders: replace with your own.
export const scenes = [
  {
    id: 'chicken',
    kicker: 'Fire-pit classic',
    word: 'MANDI',
    tag: 'Smoked chicken · Saffron rice',
    name: 'Chicken Mandi',
    desc: 'Whole chicken rubbed with house spice, slow cooked over coals and laid on saffron basmati with toasted nuts and raisins.',
    price: '₹349',
    theme: { light: '#d8462f', base: '#a81f1a', dark: '#5a0a0c', plaid: 'rgba(70,0,0,.40)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#8b1a14' },
  },
  {
    id: 'lamb',
    kicker: 'Buried for six hours',
    word: 'MADFOON',
    tag: 'Pit-buried lamb · Fried onions',
    name: 'Lamb Madfoon',
    desc: 'Lamb sealed in the pit until it gives up the bone, over rice that drank every drop of the broth, finished with crisp onions.',
    price: '₹549',
    theme: { light: '#f2ad33', base: '#c47515', dark: '#6c3907', plaid: 'rgba(95,45,0,.40)', word: '#f7b92f', btnBg: '#ffcc3d', btnFg: '#4a2a05' },
  },
  {
    id: 'alfahm',
    kicker: 'Over charcoal',
    word: 'AL FAHM',
    tag: 'Charcoal grilled · Peri peri',
    name: 'Peri Peri Al Fahm',
    desc: 'Half a chicken grilled over charcoal until the skin crackles, brushed with a slow burning peri peri glaze and served with garlic dip.',
    price: '₹299',
    theme: { light: '#bd2c3c', base: '#80142a', dark: '#3b0712', plaid: 'rgba(40,0,10,.42)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#7a1226' },
  },
  {
    id: 'mutton',
    kicker: 'Slow and tender',
    word: 'MUTTON',
    tag: 'Tender mutton · Spiced rice',
    name: 'Mutton Mandi',
    desc: 'Mutton on the bone, marinated overnight and steamed in its own juices until it parts with a spoon, over long grain rice.',
    price: '₹499',
    theme: { light: '#e8793e', base: '#b9481f', dark: '#5e1f0a', plaid: 'rgba(85,22,0,.42)', word: '#fbe3c0', btnBg: '#ffd9a0', btnFg: '#6a2408' },
  },
  {
    id: 'platter',
    kicker: 'Made for sharing',
    word: 'PLATTER',
    tag: 'Serves four to six',
    name: 'Family Platter',
    desc: 'One great tray with chicken, lamb and mutton over saffron rice, with dips and salad. Built for a full table and a long evening.',
    price: '₹1,299',
    theme: { light: '#d8462f', base: '#a81f1a', dark: '#5a0a0c', plaid: 'rgba(70,0,0,.40)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#8b1a14' },
  },
  {
    id: 'beef',
    kicker: 'Rich and slow-cooked',
    word: 'BEEF',
    tag: 'Tender beef · Spiced rice',
    name: 'Beef Mandi',
    desc: 'Tender beef slow-cooked with fragrant spices and served over long-grain mandi rice.',
    price: '₹399',
    theme: { light: '#c9774b', base: '#8f4028', dark: '#43180f', plaid: 'rgba(60,12,0,.42)', word: '#f4e3c6', btnBg: '#f7ead4', btnFg: '#6a2408' },
  },
]
