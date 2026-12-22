import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Menu, X, Phone, MapPin, Instagram, Check, Plus, Minus, Sparkles, Clock3, Utensils, ChefHat, Send } from 'lucide-react';
import './styles.css';

const PHONE = '2348027011291';
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
const dishes = [
  { name: 'The Solatos Classic', desc: 'Golden spring rolls, samosas, puff-puff and perfectly seasoned chicken.', price: 'From ₦18,000', tag: 'Guest favourite', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Golden Crunch Selection', desc: 'A generous mix of crisp, savoury bites made fresh for sharing.', price: 'From ₦25,000', tag: 'Best for sharing', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Party Table Edit', desc: 'A beautifully arranged spread for celebrations and special moments.', price: 'Custom quote', tag: 'Event ready', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85' }
];
const packages = [
  { n: 'Intimate Gatherings', p: 'From 25 guests', d: 'Thoughtful small chops service for birthdays, family celebrations and get-togethers.', features: ['Freshly prepared selection', 'Neat individual packaging', 'Pickup or delivery coordination'] },
  { n: 'Signature Celebrations', p: 'From 50 guests', d: 'A crowd-pleasing spread that makes your event feel considered from the first bite.', features: ['Curated assorted menu', 'Flexible quantity planning', 'Event-ready presentation'], popular: true },
  { n: 'Grand Occasions', p: '100+ guests', d: 'A tailored catering experience for weddings, corporate events and milestone moments.', features: ['Custom menu consultation', 'Large-event coordination', 'Presentation options'] }
];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState('The Solatos Classic');
  const [guests, setGuests] = useState('50–100 guests');
  const [event, setEvent] = useState('Birthday');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const msg = `Hello Solatos! I'd love to make an enquiry.\\nName: ${name}\\nEvent: ${event}\\nGuests: ${guests}\\nDate: ${date || 'To be confirmed'}\\nInterested in: ${selected}\\nDetails: ${note || 'Please share your available options and pricing.'}`;
    window.open(wa(msg), '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  const closeMenu = () => setMenuOpen(false);
  return <div>
    <div className="topline"><span>MADE WITH CARE. SERVED WITH JOY.</span><span>LAGOS, NIGERIA&nbsp; · &nbsp; <a href="tel:+2348027011291">+234 802 701 1291</a></span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span className="brand-name">SOLATOS<small>INTERNATIONAL SMALL CHOPS</small></span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#menu" onClick={closeMenu}>Our menu</a><a href="#story" onClick={closeMenu}>Our story</a><a href="#catering" onClick={closeMenu}>Catering</a><a href="#gallery" onClick={closeMenu}>Gallery</a>
        <a className="nav-cta" href="#order" onClick={closeMenu}>Make an enquiry <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> THE ART OF THE PERFECT BITE</div>
          <h1>Little bites.<br/><em>Big moments.</em></h1>
          <p>Beautifully prepared small chops that bring people together. From quiet celebrations to unforgettable occasions, every bite is made to be remembered.</p>
          <div className="hero-actions"><a className="button button-dark" href="#menu">Explore our menu <ArrowUpRight size={17}/></a><a className="text-link" href="#catering">Plan your event <ArrowRight size={16}/></a></div>
          <div className="hero-note"><span className="note-line"></span><span>FRESHLY MADE IN LAGOS<br/><b>ALWAYS WORTH SHARING</b></span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-img" src="https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=1500&q=90" alt="Golden freshly prepared savoury bites" />
          <div className="hero-stamp"><span>THE</span><b>SOLATOS</b><span>EXPERIENCE</span><i>✳</i></div>
          <div className="image-caption"><span>01 / 03</span><span>THE SIGNATURE SPREAD</span></div>
        </div>
        <div className="hero-vertical">CRAFTED FOR EVERY CELEBRATION</div>
      </section>

      <section className="ticker"><div>GOOD FOOD, GOOD COMPANY <b>✳</b> EVERY BITE TELLS A STORY <b>✳</b> MADE FOR SHARING <b>✳</b> GOOD FOOD, GOOD COMPANY <b>✳</b> EVERY BITE TELLS A STORY <b>✳</b></div></section>

      <section className="intro section-pad" id="story">
        <div className="section-kicker">01 — A LITTLE ABOUT US</div>
        <div className="intro-grid"><h2>We believe the<br/>best moments are<br/><em>shared around food.</em></h2><div className="intro-text"><p className="lead">At Solatos International, small chops are more than a menu item. They're the first thing guests reach for, the conversation starter, and the little detail that makes a gathering feel complete.</p><p>We bring care, flavour and thoughtful presentation to every order. Whether you're hosting at home or planning a room full of guests, we're here to make serving something special feel easy.</p><a className="under-link" href="#order">Get to know our service <ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="section-head"><div><div className="section-kicker">02 — THE MENU</div><h2>Made to be <em>passed around.</em></h2></div><p>From familiar favourites to generous party spreads, find the perfect bites for your table.</p></div>
        <div className="dish-grid">{dishes.map((d,i)=><article className="dish-card" key={d.name}><div className="dish-image"><img src={d.image} alt={d.name}/><span className="dish-number">0{i+1}</span><span className="dish-tag">{d.tag}</span></div><div className="dish-info"><div><h3>{d.name}</h3><p>{d.desc}</p></div><div className="dish-bottom"><b>{d.price}</b><button aria-label={`Enquire about ${d.name}`} onClick={()=>{setSelected(d.name);document.getElementById('order').scrollIntoView({behavior:'smooth'});}}><ArrowUpRight size={19}/></button></div></div></article>)}</div>
        <p className="menu-footnote">Menu selections and pricing can be tailored to your quantity and occasion. <a href="#order">Ask us for a quote <ArrowUpRight size={13}/></a></p>
      </section>

      <section className="quote-band"><div className="quote-image"><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85" alt="Food spread prepared for sharing"/></div><div className="quote-content"><span className="quote-mark">“</span><h2>It's the little things<br/>that make a gathering<br/><em>feel like a celebration.</em></h2><p>Thoughtful food. Beautifully served. Memories made together.</p><a className="button button-light" href="#order">Let's make it special <ArrowUpRight size={17}/></a></div></section>

      <section className="catering section-pad" id="catering">
        <div className="section-head"><div><div className="section-kicker">03 — CATERING, CONSIDERED</div><h2>Whatever the occasion,<br/><em>we've got the bites.</em></h2></div><p>Tell us what you're celebrating. We'll help you put together a spread your guests will remember.</p></div>
        <div className="package-grid">{packages.map((p,i)=><article className={p.popular?'package popular':'package'} key={p.n}>{p.popular&&<span className="popular-label">MOST REQUESTED</span>}<div className="package-top"><span>0{i+1} / PACKAGE</span><span>{p.p}</span></div><h3>{p.n}</h3><p>{p.d}</p><ul>{p.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul><a href="#order" onClick={()=>setGuests(i===0?'Up to 50 guests':i===1?'50–100 guests':'100+ guests')}>Enquire about this <ArrowUpRight size={16}/></a></article>)}</div>
      </section>

      <section className="gallery section-pad" id="gallery"><div className="section-head"><div><div className="section-kicker">04 — A FEAST FOR THE EYES</div><h2>A closer look at <em>the good stuff.</em></h2></div><p>Good food deserves a beautiful moment. Here's a taste of the experience.</p></div><div className="gallery-grid"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85" alt="Colourful food platter"/><img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=85" alt="Freshly prepared party food"/><img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85" alt="Delicious food prepared for guests"/></div></section>

      <section className="order-section section-pad" id="order">
        <div className="order-copy"><div className="section-kicker">05 — LET'S MAKE IT HAPPEN</div><h2>Your occasion.<br/><em>Our little bites.</em></h2><p>Tell us a little about what you're planning and we'll take it from there. Our team will follow up on WhatsApp to discuss availability, menu options and a quote.</p><div className="contact-detail"><Phone size={17}/><div><small>CALL OR WHATSAPP</small><a href="tel:+2348027011291">+234 802 701 1291</a></div></div><div className="contact-detail"><MapPin size={17}/><div><small>FIND US</small><span>Lagos Island, Lagos, Nigeria</span></div></div></div>
        <form className="order-form" onSubmit={submit}><div className="form-title"><span>ENQUIRY FORM</span><Sparkles size={18}/></div><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="How should we address you?"/></label><div className="form-row"><label>Occasion<select value={event} onChange={e=>setEvent(e.target.value)}><option>Birthday</option><option>Wedding</option><option>Corporate event</option><option>Family gathering</option><option>Other celebration</option></select></label><label>Guest count<select value={guests} onChange={e=>setGuests(e.target.value)}><option>Up to 50 guests</option><option>50–100 guests</option><option>100+ guests</option><option>Not sure yet</option></select></label></div><div className="form-row"><label>Event date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Interested in<select value={selected} onChange={e=>setSelected(e.target.value)}>{dishes.map(d=><option key={d.name}>{d.name}</option>)}<option>Custom catering package</option></select></label></div><label>Tell us more<textarea rows="3" value={note} onChange={e=>setNote(e.target.value)} placeholder="Venue, preferred menu, special requests..."/></label><button className="button button-dark submit-btn" type="submit">Send enquiry on WhatsApp <Send size={16}/></button><small className="form-disclaimer">Your enquiry opens a WhatsApp conversation with Solatos. No payment is taken on this website.</small>{sent&&<p className="sent-note">Your WhatsApp enquiry is ready. Please send the message in WhatsApp to complete it.</p>}</form>
      </section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand brand-footer" href="#home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SOLATOS<small>INTERNATIONAL SMALL CHOPS</small></span></a><p>Little bites. Big moments.<br/>Made with care in Lagos, Nigeria.</p><a className="footer-cta" href={wa('Hello Solatos, I would like to make an enquiry.')} target="_blank" rel="noreferrer">Let's talk <ArrowUpRight size={17}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SOLATOS INTERNATIONAL. ALL RIGHTS RESERVED.</span><span>CRAFTED FOR EVERY CELEBRATION.</span><a href="https://wa.me/2348027011291" target="_blank" rel="noreferrer">WHATSAPP US ↗</a></div></footer>
    <a className="floating-wa" href={wa('Hello Solatos! I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat with Solatos on WhatsApp"><Phone size={19}/></a>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
