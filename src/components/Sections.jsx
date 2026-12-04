import { useState } from 'react'
import Photo from './Photo.jsx'
import { useOrderCart } from './OrderCart.jsx'

/* Everything below the hero for the Majlis Mandi page. */

const Arrow = ({ size }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={size ? { width: size, height: size } : undefined}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export function Loader() {
  return (
    <div className="loader">
      <div>
        <img src={`${import.meta.env.BASE_URL}images/majlis-mandi-logo.webp`} alt="Majlis Mandi" />
      </div>
    </div>
  )
}

const PAGE_LINKS = [
  ['home', 'Home', import.meta.env.BASE_URL],
  ['about', 'About', `${import.meta.env.BASE_URL}about/`],
  ['services', 'Service', `${import.meta.env.BASE_URL}services/`],
  ['menu', 'Menu', `${import.meta.env.BASE_URL}menu/`],
  ['contact', 'Contact', `${import.meta.env.BASE_URL}contact/`],
]

export function Nav({ activePage = 'home' }) {
  return (
    <nav id="nav">
      <a href={import.meta.env.BASE_URL} className="logo" aria-label="Majlis Mandi home">
        <img src={`${import.meta.env.BASE_URL}images/majlis-mandi-logo.webp`} alt="Majlis Mandi" />
      </a>
      <div className="pill" id="pill">
        {PAGE_LINKS.map(([id, label, href]) => (
          <a href={href} className={activePage === id ? 'on' : undefined} aria-current={activePage === id ? 'page' : undefined} key={id}>{label}</a>
        ))}
      </div>
      <div className="nav-actions">
        <a href="tel:+919751744413" className="btn"><span>Enquiry now</span></a>
        <a
          href="https://wa.me/919360321472"
          className="nav-developer-contact"
          target="_blank"
          rel="noreferrer"
          aria-label="Message Deepika on WhatsApp at +919360321472"
        >
          +919360321472
        </a>
      </div>
    </nav>
  )
}

export function Marquee() {
  const items = ['Mandi Specials', 'BBQ & Grill', 'Kebabs', 'Biryanis', 'Shawarma', 'Rice & Noodles', 'Chicken Starters', 'Gravies']
  return (
    <div className="marq">
      <div className="marq-in" id="marq">
        {[0, 1, 2].flatMap((r) => items.map((t) => <span key={r + t}>{t}</span>))}
      </div>
    </div>
  )
}

const STEPS = [
  { no: 'i', h: 'Fire-pit cooked', p: 'Real coals, sealed pits and patience. No shortcuts hiding behind a lid.',
    icon: <><path d="M24 4c3 7 10 10 10 20a10 10 0 0 1-20 0c0-5 3-7 4-11 2 2 3 4 3 6 2-4 3-9 3-15z" /><path d="M19 36c1 2 3 3 5 3s4-1 5-3" /></> },
  { no: 'ii', h: 'One pot, shared', p: 'Platters built for four, six or a full family, meant to be torn apart with hands.',
    icon: <><path d="M8 20h32v6a14 14 0 0 1-14 14h-4A14 14 0 0 1 8 26z" /><path d="M6 20h36M18 12c0-3 3-3 3-6M27 12c0-3 3-3 3-6" /></> },
  { no: 'iii', h: 'Spice by hand', p: 'Whole spices, toasted and ground each morning in small batches.',
    icon: <><path d="M24 5l4 9 10-3-3 10 9 4-9 4 3 10-10-3-4 9-4-9-10 3 3-10-9-4 9-4-3-10 10 3z" /><circle cx="24" cy="24" r="4" /></> },
  { no: 'iv', h: 'Hot to your door', p: 'Packed in sealed trays and delivered while the rice is still steaming.',
    icon: <><circle cx="12" cy="36" r="6" /><circle cx="38" cy="36" r="6" /><path d="M12 36l8-16h10l8 16M20 20l-2-6h-6M26 20l4 16" /></> },
]

const STATEMENT = 'Established with a passion for authentic Arabian cuisine, Majlis Mandi brings the rich traditions and flavours of Arabia to the heart of Vriddhachalam, Tamil Nadu. Our journey is driven by a love for exceptional food, warm hospitality and the timeless tradition of sharing a meal. With carefully selected ingredients, aromatic spices and traditional cooking techniques, we strive to create a distinctive dining experience that brings families and friends together. At Majlis Mandi, every platter is prepared with passion, every flavour tells a story, and every visit is an opportunity to create memories worth sharing.'

export function About() {
  return (
    <div className="sheet">
      <section className="about" id="about">
        <div className="wrap">
          <div className="about-copy">
            <span className="kicker rv">About Majlis Mandi</span>
            <h2 className="about-title rv">A Tradition of<br /><em>Good Food</em> &amp; Great Company</h2>
            <p className="about-intro" id="stmt">
              {STATEMENT.split(/\s+/).map((w, i) => (
                <span key={i} className={'w' + (/^(authentic|Arabian|Arabia|spices|sharing|families|memories)/i.test(w) ? ' hl' : '')}>{w} </span>
              ))}
            </p>
          </div>
          <div className="arches" aria-label="Majlis Mandi dining spaces">
            <div className="arch a1"><img src={`${import.meta.env.BASE_URL}images/about-1.webp`} alt="Traditional Majlis Mandi dining area" loading="lazy" decoding="async" /></div>
            <div className="arch a2"><img src={`${import.meta.env.BASE_URL}images/about-2.webp`} alt="Family seating area at Majlis Mandi" loading="lazy" decoding="async" /></div>
          </div>
          <div className="steps">
            {STEPS.map((step, i) => (
              <div className="step rv" style={{ '--d': i }} key={step.no}>
                <span className="no">{step.no}</span>
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{step.icon}</svg>
                <h4>{step.h}</h4>
                <p>{step.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const DISHES = [
  ['Chicken Mandi', 'Chicken mandi served with fragrant rice and house accompaniments.', '₹300', 'food3.webp'],
  ['Chicken Creamy Mandi', 'Chicken mandi finished with a rich, creamy house sauce.', '₹350', 'chicken-creamy-mandi.webp'],
  ['Al Faham BBQ', 'Charcoal-grilled chicken with smoky spices and a bright house dip.', '₹180', 'al-faham-bbq.webp'],
  ['Chicken Tikka', 'Juicy chicken tikka with smoky char and fresh mint chutney.', '₹220', 'chicken-tikka.webp'],
  ['Grilled Mutton Mandi', 'Slow-roasted mutton served over aromatic mandi rice.', '₹450', 'roasted-mutton-mandi.webp'],
  ['Green Chilly Mandi', 'Chicken mandi with a lively green chilli flavour.', '₹350', 'green-chilly-mandi.webp'],
]

export function Dishes() {
  const { addItem } = useOrderCart()

  return (
    <>
      <section className="dishes dark" id="dishes">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker rv">Signature Dishes</span>
              <h2 className="big">
                <span className="mask"><span>The Flavours</span></span>
                <span className="mask"><span style={{ '--d': 1 }}>That <em>Define</em> Us.</span></span>
              </h2>
            </div>
            <p className="rv" style={{ '--d': 2 }}>From traditional mandi to smoky charcoal-grilled favourites, discover the signature dishes that make every gathering special.</p>
          </div>
          <div id="dlist">
            {DISHES.map(([name, description, price, image], i) => (
              <div className="drow" data-img={`${import.meta.env.BASE_URL}images/${image}`} key={name}>
                <span className="i">{String(i + 1).padStart(2, '0')}</span>
                <img className="drow-thumb" src={`${import.meta.env.BASE_URL}images/${image}`} alt={name} loading="lazy" decoding="async" />
                <div className="drow-info">
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <span className="drow-price">{price}</span>
                <button className="drow-order-btn" type="button" aria-label={`Add ${name} to order`} title={`Add ${name} to order`} onClick={() => addItem({ name, price })}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="peek" id="peek">
        <span>Dish photo</span>
        <img
          id="peekImg"
          src=""
          alt=""
          onError={(e) => { e.currentTarget.style.display = 'none' }}
          onLoad={(e) => {
            e.currentTarget.style.display = 'block'
            e.currentTarget.parentElement.style.aspectRatio = `${e.currentTarget.naturalWidth} / ${e.currentTarget.naturalHeight}`
          }}
        />
      </div>
    </>
  )
}

const MENU = {
  p1: [
    ['Chicken Mandi', '₹300'],
    ['Green Chilly Mandi', '₹350'],
    ['Chicken Creamy Mandi', '₹350'],
    ['Mutton Mandi Juicy', '₹400'],
    ['Mutton Mandi Creamy', '₹450'],
    ['Roasted Mutton Mandi', '₹450'],
  ],
  p2: [
    ['Al Faham BBQ', '₹180'],
    ['Pepper BBQ', '₹180'],
    ['Mexican BBQ', '₹180'],
    ['Chilli BBQ', '₹180'],
    ['Tandoori', '₹200'],
  ],
  p3: [
    ['Chicken Tikka', '₹220'],
    ['Malai Tikka', '₹250'],
    ['Chicken Hariyali Kebab', '₹240'],
    ['Chicken Akbari Kebab', '₹270'],
  ],
  p4: [
    ['Chicken Biryani', '₹200'],
    ['Mutton Biryani', '₹280'],
    ['Prawn Biryani', '₹260'],
    ['Egg Biryani', '₹160'],
    ['Plain Biryani', '₹150'],
  ],
  p5: [
    ['Arabian Shawarma Roll', '₹130'],
    ['Special Shawarma Roll', '₹160'],
    ['Mexican Shawarma Roll', '₹150'],
    ['Mexican Special Shawarma Roll', '₹170'],
    ['Plate Shawarma', '₹200'],
    ['Special Plate Shawarma', '₹240'],
  ],
  p6: [
    ['Chicken Fried Rice', '₹180'],
    ['Schezwan Chicken Rice', '₹200'],
    ['Egg Fried Rice', '₹140'],
    ['Chicken Noodles', '₹180'],
    ['Schezwan Chicken Noodles', '₹200'],
    ['Mixed Noodles', '₹250'],
  ],
  p7: [
    ['Chicken 65 (Boneless)', '₹170'],
    ['Chicken Lollipop', '₹180'],
    ['Chilli Chicken Dry', '₹220'],
    ['Chicken Pepper Dry', '₹200'],
    ['Chicken Manchurian', '₹200'],
    ['Garlic Chicken', '₹250'],
  ],
  p8: [
    ['Chicken Masala', '₹200'],
    ['Chicken Chettinad Masala', '₹230'],
    ['Chicken Kadai Masala', '₹250'],
    ['Chicken Butter Masala', '₹270'],
    ['Chicken Pepper Masala', '₹250'],
    ['Mutton Masala', '₹300'],
    ['Prawn Masala', '₹260'],
  ],
}
const TABS = [
  ['p1', 'Mandi Specials'],
  ['p2', 'BBQ & Grill'],
  ['p3', 'Kebabs'],
  ['p4', 'Biryanis'],
  ['p5', 'Shawarma'],
  ['p6', 'Rice & Noodles'],
  ['p7', 'Chicken Starters'],
  ['p8', 'Gravies'],
]

export function MenuSection() {
  const [tab, setTab] = useState('p1')
  const { addItem } = useOrderCart()
  return (
    <section className="menu dark" id="menu">
      <div className="wrap">
        <div className="head">
          <span className="kicker rv">The menu</span>
          <h2 className="big"><span className="mask"><span>Pick your plate</span></span></h2>
          <p>From traditional mandi to smoky grills, explore our signature dishes.</p>
        </div>
        <div className="tabs rv">
          {TABS.map(([id, label]) => (
            <button key={id} className={'tab' + (tab === id ? ' on' : '')} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        {Object.entries(MENU).map(([id, items]) => (
          <div className={'panel' + (tab === id ? ' on' : '')} id={id} key={id}>
            {items.map(([name, price], i) => (
              <div className="mi" style={{ '--i': i }} key={name}>
                <h4>{name}</h4><span className="dots" /><b>{price}</b>
                <button className="menu-order-btn" type="button" aria-label={`Add ${name} to order`} title={`Add ${name} to order`} onClick={() => addItem({ name, price })}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

const SAMPLE_REVIEWS = [
  { name: 'Mohammed Hisham', initials: 'MH', quote: 'The chicken mandi is fragrant and tender, with plenty of spiced rice to share.', image: 'review-mohammed-hisham.png' },
  { name: 'Aleef', initials: 'A', quote: 'A lovely spot for a family meal. The generous platter makes it easy for everyone to find a favorite. 😊🍽️', image: 'review-aleef.png' },
  { name: 'Meenakshi', initials: 'M', quote: 'The slow-cooked lamb is full of flavor, and the relaxed atmosphere makes you want to linger. 😋✨', image: 'review-meenakshi.png' },
  { name: 'Sona', initials: 'S', quote: 'The peri peri chicken has a great smoky flavor, with just the right amount of spice.', image: 'review-sona.png' },
  { name: 'Gokul', initials: 'G', quote: 'A generous meal and a welcoming place to sit, share food, and catch up.', image: 'review-gokul.png' },
  { name: 'Elangovan', initials: 'E', quote: 'The rice is full of flavor, and the platter is a great way to try a little of everything.', image: 'review-elangovan.png' },
]

export function ChefsAndReviews() {
  const [activeReview, setActiveReview] = useState(2)
  const team = [
    ['Sauli Kangro', 'Head chef'],
    ['Ashwin', 'Pit master'],
    ['Mahammed Ajeesh', 'Founder'],
  ]
  const visibleReviews = [-1, 0, 1].map((offset) => {
    const index = (activeReview + offset + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
    return { ...SAMPLE_REVIEWS[index], index, offset }
  })

  const moveReview = (direction) => {
    setActiveReview((current) => (current + direction + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length)
  }

  return (
    <div className="sheet top">
      <section className="chefs">
        <div className="wrap">
          <div className="team-title"><h2 className="team-heading rv"><span>The People <em>Behind</em> Every Plate</span></h2></div>
          <div className="row">
            <div className="chef-track" aria-label="Majlis Mandi team">
              {[0, 1].map((copy) => (
                <div className="chef-set" aria-hidden={copy === 1 ? 'true' : undefined} key={copy}>
                  {team.map(([name, role], i) => (
                    <div className="chef" style={{ '--d': i }} key={`${copy}-${role}`}>
                      <div className="arch rv" style={{ '--d': i }}>Photo<Photo file={`chef-${i + 1}.webp`} /></div>
                      <h4>{name}</h4>
                      <p>{role}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reviews" id="reviews">
        <div className="review-maroon-top" aria-hidden="true" />
        <div className="review-heading rv">
          <div className="review-kicker"><span />THE MAJLIS EXPERIENCE<span /></div>
          <h2>More Than a Meal,<em>It&apos;s a Memory.</em></h2>
          <p>Discover what makes every visit special.</p>
        </div>
        <div className="review-carousel">
          <button className="review-arrow review-arrow-left" type="button" aria-label="Previous testimonial" onClick={() => moveReview(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div className="review-track">
            {visibleReviews.map((review) => (
              <article className={`rev${review.offset === 0 ? ' rev-featured' : ' rev-side'}${review.offset === -1 ? ' rev-left' : ''}${review.offset === 1 ? ' rev-right' : ''}`} key={review.name}>
                <div className="review-author">
                  <span className="review-avatar" aria-hidden="true">
                    <img src={`${import.meta.env.BASE_URL}images/${review.image}`} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="review-author-copy">
                    <strong>{review.name}</strong>
                    <small>Generated sample quote</small>
                    <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
                  </span>
                  <span className="review-quote-mark" aria-hidden="true">“</span>
                </div>
                <div className="review-rule" />
                <p>{review.quote}</p>
                <div className="review-card-footer"><span /><i aria-hidden="true"><svg viewBox="0 0 30 18"><path d="M2 14c6-9 20-9 26 0M6 14c5-5 13-5 18 0M15 3v5M12 1h6" /></svg></i><span /></div>
              </article>
            ))}
          </div>
          <button className="review-arrow review-arrow-right" type="button" aria-label="Next testimonial" onClick={() => moveReview(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div className="review-dots" role="tablist" aria-label="Choose testimonial">
          {SAMPLE_REVIEWS.map((review, index) => (
            <button key={review.name} type="button" role="tab" aria-selected={index === activeReview} className={index === activeReview ? 'active' : ''} aria-label={`Show testimonial from ${review.name}`} onClick={() => setActiveReview(index)} />
          ))}
        </div>
        <div className="review-wave" aria-hidden="true" />
      </section>
    </div>
  )
}

export function ContactSection() {
  const address = 'Periyarnagar, Opposite AC Bus Stop, Cuddalore Main Road, Vriddhachalam-606001, Tamil Nadu'
  const mapsQuery = encodeURIComponent(address)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`
  return (
    <section className="contact-section" id="contact">
      <div className="wrap">
        <div className="contact-intro">
          <span className="kicker">Get in touch</span>
          <h2 className="contact-visit-heading">Visit <em>Us</em> Today</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-left">
            <h3 className="contact-heading">Let's make your<br /><em>celebration unforgettable</em></h3>
            <div className="contact-details">
              <div className="contact-item rv">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
                <div><span className="contact-label">Address</span><p>{address}</p></div>
              </div>
              <div className="contact-item rv" style={{ '--d': 1 }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
                <div><span className="contact-label">Phone</span><a href="tel:+919751744413">+919751744413</a></div>
              </div>
              <div className="contact-item rv" style={{ '--d': 2 }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                <div><span className="contact-label">Hours</span><p>Opens at 12:00 PM</p></div>
              </div>
              <div className="contact-socials">
                <a href="https://www.instagram.com/majlis_mandi/" target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram @majlis_mandi
                </a>
                <a href="https://wa.me/919751744413" target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                    <path d="M16.04 3C8.84 3 3 8.8 3 15.96c0 2.28.6 4.5 1.74 6.46L3 29l6.76-1.7a13.1 13.1 0 0 0 6.28 1.6C23.2 28.9 29 23.1 29 15.96 29 8.8 23.2 3 16.04 3Zm0 23.7c-1.96 0-3.88-.52-5.56-1.5l-.4-.24-4.02 1 1.06-3.9-.26-.4a10.6 10.6 0 0 1-1.64-5.7c0-5.86 4.8-10.62 10.7-10.62 5.9 0 10.7 4.76 10.7 10.62 0 5.84-4.8 10.74-10.58 10.74Zm5.86-7.96c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.5-.16-.72.16-.22.32-.84 1.04-1.02 1.26-.2.2-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.6a9.7 9.7 0 0 1-1.78-2.2c-.18-.32-.02-.5.14-.66.14-.14.32-.38.48-.56.16-.2.22-.32.32-.54.1-.22.06-.4-.02-.56-.08-.16-.72-1.74-1-2.38-.26-.62-.52-.54-.72-.54h-.6c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.68s1.14 3.1 1.3 3.32c.2.2 2.24 3.4 5.4 4.76.76.32 1.34.52 1.8.66.76.24 1.44.2 2 .12.6-.1 1.9-.78 2.16-1.52.26-.76.26-1.4.18-1.52-.08-.14-.3-.22-.62-.38Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="contact-map rv" style={{ '--d': 1 }}>
            <iframe
              title="Google Maps showing the Majlis Mandi address in Vriddhachalam"
              src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href={import.meta.env.BASE_URL} aria-label="Majlis Mandi home" className="footer-logo">
            <img src={`${import.meta.env.BASE_URL}images/majlis-mandi-logo.webp`} alt="Majlis Mandi" loading="lazy" decoding="async" />
          </a>
          <p className="footer-phrase">Come hungry. Leave <em>full.</em></p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href={import.meta.env.BASE_URL}>Home</a>
          <a href={`${import.meta.env.BASE_URL}about/`}>About</a>
          <a href={`${import.meta.env.BASE_URL}services/`}>Services</a>
          <a href={`${import.meta.env.BASE_URL}menu/`}>Menu</a>
          <a href={`${import.meta.env.BASE_URL}contact/`}>Contact</a>
        </nav>
      </div>
      <div className="footer-wordmark" aria-hidden="true">Majlis Mandi</div>
      <div className="footer-bottom">
        <span>© Majlis Mandi. All rights reserved.</span>
        <span className="footer-credit">
          Designed &amp; Developed by Deepika S
          <a href="https://wa.me/919360321472" target="_blank" rel="noreferrer" aria-label="Message +919360321472 on WhatsApp" title="WhatsApp +919360321472">
            <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M16.04 3C8.84 3 3 8.8 3 15.96c0 2.28.6 4.5 1.74 6.46L3 29l6.76-1.7a13.1 13.1 0 0 0 6.28 1.6C23.2 28.9 29 23.1 29 15.96 29 8.8 23.2 3 16.04 3Zm0 23.7c-1.96 0-3.88-.52-5.56-1.5l-.4-.24-4.02 1 1.06-3.9-.26-.4a10.6 10.6 0 0 1-1.64-5.7c0-5.86 4.8-10.62 10.7-10.62 5.9 0 10.7 4.76 10.7 10.62 0 5.84-4.8 10.74-10.58 10.74Zm5.86-7.96c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.5-.16-.72.16-.22.32-.84 1.04-1.02 1.26-.2.2-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.6a9.7 9.7 0 0 1-1.78-2.2c-.18-.32-.02-.5.14-.66.14-.14.32-.38.48-.56.16-.2.22-.32.32-.54.1-.22.06-.4-.02-.56-.08-.16-.72-1.74-1-2.38-.26-.62-.52-.54-.72-.54h-.6c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.68s1.14 3.1 1.3 3.32c.2.2 2.24 3.4 5.4 4.76.76.32 1.34.52 1.8.66.76.24 1.44.2 2 .12.6-.1 1.9-.78 2.16-1.52.26-.76.26-1.4.18-1.52-.08-.14-.3-.22-.62-.38Z" />
            </svg>
            +919360321472
          </a>
        </span>
      </div>
    </footer>
  )
}

