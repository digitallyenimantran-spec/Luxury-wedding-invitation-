import React, { useEffect, useState } from 'react';
import { wedding } from './config';
import { ArrowDown, MapPin, CalendarDays, Music2, VolumeX, Heart, Instagram, Mail, Menu, X } from 'lucide-react';

function Countdown() {
  const [left, setLeft] = useState({});
  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(wedding.dateISO).getTime() - Date.now());
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <div className="countdown">{Object.entries(left).map(([key, value]) => <div className="count-unit" key={key}><strong>{String(value ?? 0).padStart(2,'0')}</strong><span>{key}</span></div>)}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', guests: '2', attending: 'Joyfully accepts', message: '' });

  const toggleMusic = () => {
    const audio = document.getElementById('wedding-audio');
    if (!wedding.musicUrl || !audio) return;
    if (musicOn) audio.pause(); else audio.play().catch(() => {});
    setMusicOn(!musicOn);
  };
  const submitRSVP = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Wedding RSVP — ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nGuests: ${form.guests}\nResponse: ${form.attending}\nMessage: ${form.message}`);
    window.location.href = `mailto:${wedding.rsvpEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };
  const closeMenu = () => setMenuOpen(false);

  return <main>
    {wedding.musicUrl && <audio id="wedding-audio" src={wedding.musicUrl} loop />}
    <header className="topbar">
      <a className="brand" href="#home">{wedding.bride[0]} <span>&</span> {wedding.groom[0]}</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['Our Story','Celebration','The Details','Gallery','RSVP'].map((item, i) => <a key={item} href={['#story','#events','#details','#gallery','#rsvp'][i]} onClick={closeMenu}>{item}</a>)}
      </nav>
      <button className="music-button" onClick={toggleMusic} title={wedding.musicUrl ? 'Toggle music' : 'Add musicUrl in config.js'}>{musicOn ? <VolumeX size={16}/> : <Music2 size={16}/>} <span>{musicOn ? 'Pause music' : 'Play music'}</span></button>
    </header>

    <section className="hero" id="home" style={{'--hero-image': `url("${wedding.coverImage}")`}}>
      <div className="hero-shade"></div>
      <div className="hero-content">
        <p className="eyebrow light">{wedding.welcomeLine}</p>
        <div className="hero-names">{wedding.bride}<span className="ampersand">&</span>{wedding.groom}</div>
        <div className="ornament"><span></span><Heart size={15}/><span></span></div>
        <p className="hero-date">{wedding.dateLabel}</p>
        <a className="outline-button" href="#story">Discover our celebration <ArrowDown size={15}/></a>
      </div>
      <div className="hero-caption">A NEW CHAPTER BEGINS</div>
    </section>

    <section className="intro section-pad">
      <p className="eyebrow">WITH FULL HEARTS</p>
      <h1>We are getting<br/><em>married.</em></h1>
      <p className="intro-copy">A day filled with love, laughter and the beginning of forever.<br/>It would mean the world to have you with us.</p>
      <div className="small-rule"></div>
      <p className="date-script">{wedding.dateLabel}</p>
    </section>

    <section className="story section-pad" id="story">
      <div className="story-photo"><img src={wedding.coupleImage} alt={`${wedding.bride} and ${wedding.groom}`} /></div>
      <div className="story-copy">
        <p className="eyebrow">THE BEGINNING OF FOREVER</p>
        <h2>Our <em>story</em></h2>
        <p>{wedding.story}</p>
        <div className="signature">{wedding.bride} <span>&</span> {wedding.groom}</div>
      </div>
    </section>

    <section className="count-section section-pad">
      <p className="eyebrow light">UNTIL WE SAY “I DO”</p>
      <h2>Counting down to <em>forever</em></h2>
      <Countdown/>
      <p className="count-date">{wedding.dateLabel}</p>
    </section>

    <section className="events section-pad" id="events">
      <p className="eyebrow">SAVE THE MOMENT</p>
      <h2>Wedding <em>celebrations</em></h2>
      <p className="section-sub">Every moment is a memory waiting to happen. We hope you can join us for all the festivities.</p>
      <div className="event-grid">{wedding.events.map((event, i) => <article className="event-card" key={event.name}>
        <span className="event-number">0{i+1}</span>
        <div className="event-flower">✳</div>
        <h3>{event.name}</h3><p className="event-date">{event.date}</p>
        <div className="event-line"></div>
        <p>{event.note}</p>
        <div className="event-meta"><CalendarDays size={15}/>{event.time}</div>
        <div className="event-meta"><MapPin size={15}/>{event.venue}</div>
        <span className="dress-code">ATTIRE · {event.dress}</span>
      </article>)}</div>
    </section>

    <section className="details section-pad" id="details">
      <div className="details-inner">
        <p className="eyebrow light">WE CAN'T WAIT TO SEE YOU</p>
        <h2>Meet us <em>there.</em></h2>
        <p>{wedding.location}</p>
        <a className="outline-button" href={wedding.mapUrl} target="_blank" rel="noreferrer"><MapPin size={15}/> View on Google Maps</a>
      </div>
    </section>

    <section className="gallery-section section-pad" id="gallery">
      <p className="eyebrow">A FEW FAVOURITE MOMENTS</p>
      <h2>Through our <em>lens</em></h2>
      <div className="gallery">{wedding.gallery.map((src, i) => <img key={src} src={src} alt={`Couple gallery ${i+1}`} loading="lazy"/>)}</div>
    </section>

    <section className="rsvp section-pad" id="rsvp">
      <p className="eyebrow">KINDLY REPLY</p>
      <h2>Will you <em>join us?</em></h2>
      <p className="section-sub">Your presence is the most beautiful gift. Please let us know if you can make it.</p>
      <form className="rsvp-form" onSubmit={submitRSVP}>
        <label>Your full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label>
        <label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email (optional)"/></label>
        <div className="form-row">
          <label>Number of guests<select value={form.guests} onChange={e=>setForm({...form,guests:e.target.value})}>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
          <label>Your response<select value={form.attending} onChange={e=>setForm({...form,attending:e.target.value})}><option>Joyfully accepts</option><option>Regretfully declines</option></select></label>
        </div>
        <label>A note for the couple<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write a little message..."/></label>
        <button className="solid-button" type="submit">Send your RSVP <Heart size={15}/></button>
        {submitted && <p className="form-note">Your email app should open with your RSVP details. Thank you!</p>}
      </form>
    </section>

    <footer className="footer">
      <div className="footer-mark">{wedding.bride[0]} <span>&</span> {wedding.groom[0]}</div>
      <p>With love, {wedding.bride} & {wedding.groom}</p>
      <p className="footer-date">{wedding.dateLabel}</p>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
      <small>MADE WITH LOVE</small>
    </footer>
  </main>;
}

export default App;