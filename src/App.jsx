import { useEffect, useState } from "react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  Utensils,
  Users,
  Wifi,
  X,
  Heart,
  PartyPopper,
  Sparkles,
} from "lucide-react";

const PHONE = "+919608832449";
const wa = (message) =>
  `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(message)}`;
const slides = [
  {
    tag: "A place for every occasion",
    title: "Celebrate life’s\\nbeautiful moments.",
    desc: "From intimate gatherings to grand celebrations, make every occasion feel extraordinary.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=85",
    action: "Plan your celebration",
  },
  {
    tag: "Stay a little longer",
    title: "Comfort that feels\\nlike coming home.",
    desc: "Unwind, recharge and enjoy a welcoming stay in the heart of Gaya.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=85",
    action: "Enquire about rooms",
  },
  {
    tag: "Gather around the table",
    title: "Good food. Great\\ncompany. Always.",
    desc: "Bring your favourite people together over a memorable dining experience.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=85",
    action: "Ask about dining",
  },
];
const gallery = [
  [
    "Celebrations",
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
  ],
  [
    "Elegant dining",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
  ],
  [
    "Comfortable stays",
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
  ],
  [
    "Special occasions",
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
  ],
  [
    "A warm welcome",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  ],
  [
    "The dining experience",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  ],
];

function App() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [slide, setSlide] = useState(0);
  const [booking, setBooking] = useState("event");
  const [form, setForm] = useState({
    name: "",
    date: "",
    guests: "",
    details: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("sc-theme");
    if (saved) setDark(saved === "dark");
  }, []);
  useEffect(() => {
    localStorage.setItem("sc-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    const timer = setInterval(
      () => setSlide((s) => (s + 1) % slides.length),
      6000,
    );
    return () => clearInterval(timer);
  }, []);

  const current = slides[slide];
  const submit = (e) => {
    e.preventDefault();
    const type = booking === "event" ? "Event / function" : "Room stay";
    const msg = `Hello Shrawani Continental! I would like to enquire about a ${type}.%0AName: ${form.name}%0ADate: ${form.date}%0AGuests: ${form.guests}%0ADetails: ${form.details}`;
    window.open(
      `https://wa.me/${PHONE.replace("+", "")}?text=${msg}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };
  const nav = [
    ["Home", "#home"],
    ["Experience", "#experience"],
    ["Celebrations", "#celebrations"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];
  const go = (id) => {
    setMenu(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={dark ? "site dark" : "site"}>
      <div className="topline">
        <span>
          <MapPin size={13} /> Near Delha Police Station, Gaya, Bihar
        </span>
        <a href={`tel:${PHONE}`}>
          <Phone size={13} /> +91 96088 32449
        </a>
      </div>
      <header className="header">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("#home");
          }}
        >
          <span className="brand-mark">S</span>
          <span>
            <b>SHRAWANI</b>
            <small>CONTINENTAL · GAYA</small>
          </span>
        </a>
        <nav className="desktop-nav">
          {nav.map(([n, id]) => (
            <a
              key={id}
              href={id}
              onClick={(e) => {
                e.preventDefault();
                go(id);
              }}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Toggle light and dark theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            className="nav-cta"
            href={wa(
              "Hello, I would like to enquire about Shrawani Continental.",
            )}
          >
            Enquire now <ArrowUpRight size={15} />
          </a>
          <button
            className="icon-btn mobile-menu"
            aria-label="Open menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && (
          <nav className="mobile-nav">
            {nav.map(([n, id]) => (
              <a
                key={id}
                href={id}
                onClick={(e) => {
                  e.preventDefault();
                  go(id);
                }}
              >
                {n}
              </a>
            ))}
            <a
              href={wa(
                "Hello, I would like to enquire about Shrawani Continental.",
              )}
            >
              WhatsApp enquiry
            </a>
          </nav>
        )}
      </header>

      <main>
        <section
          className="hero"
          id="home"
          style={{
            backgroundImage: `linear-gradient(90deg,rgba(24,10,15,.82),rgba(24,10,15,.28)),url("${current.image}")`,
          }}
        >
          <div className="hero-content">
            <div className="eyebrow light">
              <span /> {current.tag}
            </div>
            <h1>
              {current.title.split("\\n").map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </h1>
            <p>{current.desc}</p>
            <div className="hero-buttons">
              <a
                className="gold-btn"
                href={wa(`Hello, I would like to know more: ${current.tag}.`)}
              >
                {current.action} <ArrowRight size={17} />
              </a>
              <a className="text-btn" href="#experience">
                Discover Shrawani <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>01 / 03 — SHRAWANI EXPERIENCES</span>
            <div className="slider-controls">
              <button
                aria-label="Previous slide"
                onClick={() =>
                  setSlide((slide + slides.length - 1) % slides.length)
                }
              >
                <ChevronLeft />
              </button>
              <div className="dots">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to slide ${i + 1}`}
                    className={slide === i ? "active" : ""}
                    onClick={() => setSlide(i)}
                  />
                ))}
              </div>
              <button
                aria-label="Next slide"
                onClick={() => setSlide((slide + 1) % slides.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </section>

        <section className="intro section-wrap" id="experience">
          <div className="intro-copy">
            <div className="eyebrow">
              <span /> WELCOME TO SHRAWANI
            </div>
            <h2>
              More than a place.
              <br />
              <i>A feeling to remember.</i>
            </h2>
            <p>
              Whether you are planning a once-in-a-lifetime celebration, sharing
              a meal with loved ones or looking for a comfortable stay, Shrawani
              Continental welcomes you with warmth.
            </p>
            <a className="under-link" href="#contact">
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="intro-photo">
              <img
              src="shrawani.jpeg"
              alt="Premium hotel hospitality inspiration"
            />
            {/* <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85"
              alt="Premium hotel hospitality inspiration"
            /> */}
            {/* <div className="photo-note">
              <Sparkles size={18} />
              <span>
                <b>40,000 SQFT</b>
                <small>Advertised property area</small>
              </span>
            </div> */}
          </div>
        </section>

        <section className="services section-wrap" id="celebrations">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> MAKE YOURSELF AT HOME
              </div>
              <h2>
                Spaces for every
                <br />
                <i>kind of occasion.</i>
              </h2>
            </div>
            <p>
              Thoughtful hospitality for the moments that bring people together.
            </p>
          </div>
          <div className="service-grid">
            <article className="service-card large">
              <img
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85"
                alt="Wedding banquet inspiration"
              />
              <div className="service-overlay">
                <span>01 / CELEBRATE</span>
                <h3>
                  Weddings &<br />
                  Banquet Events
                </h3>
                <p>Make your big day a beautiful memory.</p>
                <a
                  href={wa(
                    "Hello, I would like to enquire about wedding or banquet booking.",
                  )}
                >
                  Enquire about events <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
            <article className="service-card">
              <img
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85"
                alt="Hotel room inspiration"
              />
              <div className="service-overlay">
                <span>02 / UNWIND</span>
                <h3>
                  Comfortable
                  <br />
                  Room Stays
                </h3>
                <p>A welcoming space to relax and recharge.</p>
                <a
                  href={wa(
                    "Hello, I would like to enquire about room availability.",
                  )}
                >
                  Enquire about rooms <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
            <article className="service-card">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85"
                alt="Restaurant dining inspiration"
              />
              <div className="service-overlay">
                <span>03 / SAVOUR</span>
                <h3>
                  Restaurant &<br />
                  Dining
                </h3>
                <p>Good food makes every gathering better.</p>
                <a
                  href={wa(
                    "Hello, I would like to enquire about restaurant dining.",
                  )}
                >
                  Ask about dining <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="facts">
          <div className="facts-inner">
            <div>
              <span className="fact-number">07</span>
              <b>Floors</b>
              <small>Seven functioning floors</small>
            </div>
            <div>
              <span className="fact-number">40k</span>
              <b>Square feet</b>
              <small>As advertised on the property sign</small>
            </div>
            <div>
              <span className="fact-number">
                <Heart size={35} />
              </span>
              <b>Every occasion</b>
              <small>Celebrations, stays and dining</small>
            </div>
          </div>
        </section>

        <section className="booking section-wrap" id="booking">
          <div className="booking-copy">
            <div className="eyebrow">
              <span /> LET'S MAKE A PLAN
            </div>
            <h2>
              Your occasion
              <br />
              <i>starts right here.</i>
            </h2>
            <p>
              Share a few details and our team can follow up with you directly
              on WhatsApp.
            </p>
            <div className="booking-points">
              <span>
                <Check /> Simple direct enquiry
              </span>
              <span>
                <Check /> Event and room requests
              </span>
              <span>
                <Check /> Speak with the hotel team
              </span>
            </div>
          </div>
          <form className="booking-form" onSubmit={submit}>
            <div className="form-head">
              <span>BOOKING ENQUIRY</span>
              <span className="form-step">01 — 02</span>
            </div>
            <div className="booking-tabs">
              <button
                type="button"
                className={booking === "event" ? "selected" : ""}
                onClick={() => {
                  setBooking("event");
                  setSent(false);
                }}
              >
                <PartyPopper size={17} /> Event / Function
              </button>
              <button
                type="button"
                className={booking === "room" ? "selected" : ""}
                onClick={() => {
                  setBooking("room");
                  setSent(false);
                }}
              >
                <BedDouble size={17} /> Room stay
              </button>
            </div>
            <label>
              Your name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
              />
            </label>
            <div className="form-row">
              <label>
                Preferred date
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </label>
              <label>
                {booking === "event" ? "Expected guests" : "Number of guests"}
                <input
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  placeholder="e.g. 100"
                />
              </label>
            </div>
            <label>
              {booking === "event"
                ? "Tell us about your function"
                : "Room requirements"}
              <textarea
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder={
                  booking === "event"
                    ? "Wedding, birthday, reception…"
                    : "Number of rooms or any preferences…"
                }
                rows="3"
              />
            </label>
            <button className="submit-btn" type="submit">
              Continue on WhatsApp <ArrowUpRight size={17} />
            </button>
            {sent && (
              <p className="success-note">
                <Check size={15} /> Your WhatsApp enquiry is ready to send.
              </p>
            )}
            <small className="privacy-note">
              Your enquiry opens WhatsApp. No payment is collected on this
              website.
            </small>
          </form>
        </section>

        <section className="gallery-section section-wrap" id="gallery">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> A GLIMPSE OF THE EXPERIENCE
              </div>
              <h2>
                Moments worth
                <br />
                <i>looking back on.</i>
              </h2>
            </div>
            <p>
              Explore the atmosphere. Replace these inspiration images with
              actual Shrawani Continental photographs before launch.
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map(([name, img], i) => (
              <a
                key={name}
                href={img}
                target="_blank"
                rel="noreferrer"
                className={`gallery-item g${i + 1}`}
              >
                <img src={img} alt={`${name} — illustrative inspiration`} />
                <span>
                  {name} <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
          <p className="image-disclaimer">
            Photography shown is illustrative stock imagery, not verified
            photographs of the property.
          </p>
        </section>

        <section className="location" id="contact">
          <div className="location-inner">
            <div className="location-copy">
              <div className="eyebrow light">
                <span /> COME FIND US
              </div>
              <h2>
                We'd love to
                <br />
                <i>welcome you.</i>
              </h2>
              <p>
                Find Shrawani Continental near Delha Police Station, Gaya,
                Bihar.
              </p>
              <div className="contact-lines">
                <a href={`tel:${PHONE}`}>
                  <Phone />{" "}
                  <span>
                    <small>CALL US</small>+91 96088 32449
                  </span>
                </a>
                <a
                  href={wa(
                    "Hello Shrawani Continental, I would like to make an enquiry.",
                  )}
                >
                  <span className="wa-symbol">W</span>
                  <span>
                    <small>WHATSAPP</small>Start a conversation
                  </span>
                </a>
                <div>
                  <MapPin />
                  <span>
                    <small>LOCATION</small>Near Delha Police Station, Gaya,
                    Bihar
                  </span>
                </div>
              </div>
              <a
                className="gold-btn"
                target="_blank"
                rel="noreferrer"
                href="https://www.google.com/maps/search/?api=1&query=Shrawani+Continental+near+Delha+Police+Station+Gaya+Bihar"
              >
                Get directions <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="map-card">
              <div className="map-pattern">
                <MapPin size={36} />
                <b>SHRAWANI CONTINENTAL</b>
                <span>Near Delha Police Station · Gaya</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Shrawani+Continental+near+Delha+Police+Station+Gaya+Bihar"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">S</span>
          <span>
            <b>SHRAWANI</b>
            <small>CONTINENTAL · GAYA</small>
          </span>
        </a>

        <p>Hospitality for all of life's special moments.</p>

        {/* Social Media Links */}
        <div className="footer-socials">
          <a
            href="https://www.instagram.com/shrawanicontinental/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.facebook.com/shrawanicontinental/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://www.youtube.com/@shrawanicontinental"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            title="YouTube"
          >
            <FaYoutube />
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Shrawani Continental. All rights
            reserved.
          </span>
          <span>Hotel · Restaurant · Celebrations</span>
        </div>
      </footer>

      <a
        className="floating-wa"
        href={wa("Hello Shrawani Continental, I would like to enquire.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <span>W</span>
        <b>Book on WhatsApp</b>
      </a>
    </div>
  );
}
export default App;
