import { useEffect } from 'react'
import { Footer, MenuSection, Nav } from './Sections.jsx'

const PHONE = '+9486217041'
const PHONE_LINK = 'tel:+9486217041'
const ADDRESS = 'Periyarnagar, Opposite AC Bus Stop, Cuddalore Main Road, Vriddhachalam-606001, Tamil Nadu'
const SITE_BASE = import.meta.env.BASE_URL

function PageHero({ title }) {
  return (
    <header className="page-hero">
      <img className="page-hero-image" src={`${SITE_BASE}images/dish-1.webp`} alt="" aria-hidden="true" />
      <div className="page-hero-copy">
        <img className="page-hero-logo" src={`${SITE_BASE}images/majlis-mandi-logo.webp`} alt="Majlis Mandi" />
        <h1>{title}</h1>
        <p><a href={SITE_BASE}>Home</a><span aria-hidden="true">/</span>{title}</p>
      </div>
    </header>
  )
}

function Eyebrow({ children }) {
  return <span className="page-eyebrow">{children}</span>
}

function AboutPage() {
  return (
    <>
      <section className="page-section about-story">
        <div className="page-container about-layout">
          <div className="about-copy">
            <Eyebrow>About Majlis Mandi</Eyebrow>
            <h2>Welcome to <em>Majlis Mandi</em></h2>
            <p>At Majlis Mandi, we bring the warmth of Arabian hospitality to Vriddhachalam. Our food is inspired by the tradition of gathering around a generous table, sharing fragrant rice, fire-kissed meats and the stories that come with them.</p>
            <p>We prepare every meal with carefully chosen spices and a little patience. From a quick lunch to a family celebration, our aim is simple: make every visit feel welcoming, satisfying and worth sharing.</p>
            <a className="page-cta" href={`${SITE_BASE}menu/`}>Explore our menu <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-photos">
            <img className="about-photo-main" src={`${SITE_BASE}images/about-1.webp`} alt="The welcoming dining space at Majlis Mandi" />
            <img className="about-photo-inset" src={`${SITE_BASE}images/about-2.webp`} alt="A family dining area" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="page-section page-section-soft">
        <div className="page-container about-principles">
          <article>
            <Eyebrow>Our vision</Eyebrow>
            <h2>A table full of joy</h2>
            <p>To welcome our community with delicious food, thoughtful service and the generous spirit of shared dining.</p>
          </article>
          <article>
            <Eyebrow>Our mission</Eyebrow>
            <h2>Good food, made with care</h2>
            <p>To serve satisfying meals made with quality ingredients, keep improving with our guests, and make every gathering feel special.</p>
          </article>
        </div>
      </section>
      <section className="page-section">
        <div className="page-container">
          <div className="page-heading">
            <Eyebrow>Our people</Eyebrow>
            <h2>The team behind every plate</h2>
          </div>
          <div className="team-grid">
            {[
              ['chef-1.webp', 'Our Head Chef', 'Bringing care and craft to every recipe.'],
              ['chef-2.webp', 'Our Kitchen Team', 'Preparing each order fresh for your table.'],
              ['chef-3.webp', 'Our Hospitality Team', 'Making every guest feel at home.'],
            ].map(([image, title, description]) => (
              <article className="team-card" key={title}>
                <img src={`${import.meta.env.BASE_URL}images/${image}`} alt="" loading="lazy" />
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

const SERVICES = [
  ['♨', 'Expert chefs', 'Our kitchen team brings care and experience to every dish.'],
  ['✦', 'Quality food', 'Freshly prepared favourites made with thoughtfully chosen ingredients.'],
  ['＋', 'Easy ordering', 'Call us to ask about your order and the menu.'],
  ['◷', 'Friendly service', 'A welcoming team ready to help make your visit comfortable.'],
  ['◆', 'Authentic taste', 'Slow cooking and aromatic spices bring depth to every bite.'],
  ['∞', 'Rice to share', 'Enjoy fragrant rice alongside your mandi favourites.'],
]

function ServicesPage() {
  return (
    <>
      <section className="page-section">
        <div className="page-container">
          <div className="page-heading">
            <Eyebrow>What we offer</Eyebrow>
            <h2>Made for good food and good company</h2>
            <p>From the first welcome to the last spoonful, we want your time at Majlis Mandi to feel special.</p>
          </div>
          <div className="service-grid">
            {SERVICES.map(([icon, title, description]) => (
              <article className="service-card" key={title}>
                <span className="service-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-section page-section-dark">
        <div className="page-container values-layout">
          <div>
            <Eyebrow>Our values</Eyebrow>
            <h2>Hospitality in every detail</h2>
            <ul className="values-list">
              <li>Warm, thoughtful service</li>
              <li>Respect for food and tradition</li>
              <li>Quality ingredients and careful preparation</li>
              <li>A welcoming place for families and friends</li>
            </ul>
          </div>
          <div>
            <Eyebrow>Our promise</Eyebrow>
            <h2>Made to be shared</h2>
            <p>Whether you are visiting for a meal or planning a gathering, our team is happy to help you find the right dishes for your table.</p>
            <a className="page-cta page-cta-light" href={PHONE_LINK}>Call to enquire <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  const mapsQuery = encodeURIComponent(ADDRESS)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`

  return (
    <section className="page-section contact-page-section">
      <div className="page-container">
        <div className="page-heading">
          <Eyebrow>Get in touch</Eyebrow>
          <h2>We'd love to hear from you</h2>
          <p>Planning a visit or have a question? Give our team a call.</p>
        </div>
        <div className="contact-page-grid">
          <div className="contact-info-card">
            <article>
              <span className="contact-info-label">Visit us</span>
              <p>{ADDRESS}</p>
            </article>
            <article>
              <span className="contact-info-label">Call us</span>
              <a href={PHONE_LINK}>{PHONE}</a>
            </article>
            <article>
              <span className="contact-info-label">Opening time</span>
              <p>Open from 12:00 PM</p>
            </article>
            <a className="page-cta" href={PHONE_LINK}>Enquiry now <span aria-hidden="true">→</span></a>
          </div>
          <div className="page-map">
            <iframe
              title="Map showing Majlis Mandi in Vriddhachalam"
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

function MenuPage() {
  return (
    <div className="menu-page-content">
      <MenuSection />
    </div>
  )
}

const PAGE_TITLES = {
  about: 'About Us',
  services: 'Services',
  menu: 'Menu',
  contact: 'Contact Us',
}

export default function ContentPage({ page }) {
  const activePage = page
  const title = PAGE_TITLES[activePage]
  useEffect(() => {
    document.title = `Majlis Mandi | ${title}`
  }, [title])

  const content = {
    about: <AboutPage />,
    services: <ServicesPage />,
    menu: <MenuPage />,
    contact: <ContactPage />,
  }[activePage]

  return (
    <>
      <Nav activePage={activePage} />
      <main className="content-page">
        <PageHero title={title} />
        {content}
      </main>
      <Footer />
    </>
  )
}
