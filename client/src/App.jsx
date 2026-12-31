import { useEffect, useState } from "react";
import "./style.css";

const bengaliDigits = "০১২৩৪৫৬৭৮৯";
const bn = (value) => String(value).replace(/\d/g, (digit) => bengaliDigits[digit]);
const milestones = [
  { year: "২০১৮", title: "একটি স্বপ্নের শুরু", text: "মাইতি পাড়ার মানুষের ভালোবাসা ও উদ্যোগে প্রথম সর্বজনীন রথযাত্রার সূচনা।" },
  { year: "২০২০", title: "বিশ্বাসে একসঙ্গে", text: "কঠিন সময়েও ভক্তি, প্রার্থনা আর মানুষের পাশে থাকার বন্ধন অটুট ছিল।" },
  { year: "২০২৪", title: "উৎসবে সবার অংশ", text: "পাড়ার প্রতিটি পরিবার, স্বেচ্ছাসেবক ও ভক্তের মিলনে রথযাত্রা হয়ে ওঠে প্রাণের উৎসব।" },
];
const galleryPhotos = [
  { year: "2026", src: "/779019189_122110938795427363_2963637259874110206_n.jpg", alt: "সবুজ পথ ধরে মাইতি পাড়ার রথযাত্রার শোভাযাত্রা", caption: "পাড়ার পথে রথের টান", className: "gallery-tall" },
  { year: "2026", src: "/783856899_122111492103427363_3953439455641910039_n.jpg", alt: "জলাশয়ের পাশ দিয়ে চলেছে রথযাত্রার শোভাযাত্রা", caption: "একসাথে চলার আনন্দ", className: "gallery-wide" },
  { year: "2026", src: "/774668337_122107943193427363_6276744650976261950_n.jpg", alt: "দিনের আলোয় ফুলে সাজানো রথ", caption: "ফুলে ফুলে সাজানো রথ", className: "" },
  { year: "2026", src: "/773644001_122107942791427363_8159863472712463342_n.jpg", alt: "রাতে আলোর মালায় উজ্জ্বল রথ", caption: "আলোয় ভরা রথযাত্রা", className: "" },
  { year: "2026", src: "/774471235_122107943331427363_2752967736327527692_n.jpg", alt: "গ্রামের পথে রথ ও ভক্তদের শোভাযাত্রা", caption: "ভক্তির পথে", className: "" },
  { year: "2026", src: "/770831280_122107942917427363_5402972204187964746_n.jpg", alt: "রথকে ঘিরে পাড়ার মানুষ ও ভক্তদের সমাগম", caption: "সবার মিলন, সবার উৎসব", className: "gallery-wide" },
  { year: "2026", src: "/773379512_122107943019427363_8920401211040114586_n.jpg", alt: "রাতের রথযাত্রায় ভক্তদের সঙ্গে সজ্জিত রথ", caption: "সন্ধ্যার শোভাযাত্রা", className: "" },
  { year: "2026", src: "/774469225_122107943151427363_7221531793212058519_n.jpg", alt: "রথের সামনে পাড়ার মানুষের সমাগম", caption: "আমাদের পাড়ার ঐতিহ্য", className: "" },
  { year: "2026", src: "/WhatsApp Image 2026-12-29 at 17.48.33 (1).jpeg", alt: "সজ্জিত রথের সামনে পাড়ার মানুষ", caption: "২০২৬-এর পাড়ার মিলন", className: "gallery-wide" },
  { year: "2025", src: "/WhatsApp Image 2026-12-29 at 17.48.21.jpeg", alt: "সবুজ পথে রথযাত্রার দিন", caption: "রথের পথে", className: "gallery-wide" },
  { year: "2025", src: "/WhatsApp Image 2026-12-29 at 17.47.56.jpeg", alt: "আলোকিত রথের পাশে একটি পরিবার", caption: "পরিবারের সঙ্গে উৎসব", className: "" },
  { year: "2024", src: "/WhatsApp Image 2026-12-29 at 17.48.21 (1).jpeg", alt: "আলোকসজ্জায় সাজানো রথ", caption: "২০২৪-এর রথসজ্জা", className: "gallery-wide" },
];
const galleryVideos = [
  { src: "/WhatsApp%20Video%202026-12-29%20at%2017.48.31.mp4", caption: "রথযাত্রার ভিডিও ১" },
  { src: "/WhatsApp%20Video%202026-12-29%20at%2017.48.32.mp4", caption: "রথযাত্রার ভিডিও ২" },
];
const traditions = [
  { icon: "✿", title: "মঙ্গল আরতি", text: "ভোরের প্রদীপ, শঙ্খধ্বনি আর প্রভুর নামে দিনের শুভ সূচনা।" },
  { icon: "☼", title: "রথের টান", text: "একসঙ্গে রথের দড়ি ধরে পথ চলার আনন্দে মেতে ওঠে পাড়া।" },
  { icon: "❋", title: "ভোগ ও প্রসাদ", text: "ভক্তি দিয়ে নিবেদন, সবার সঙ্গে ভাগ করে নেওয়া প্রসাদ।" },
];

function App() {
  const target = new Date("2027-07-05T00:00:00+05:30");
  const getTime = () => {
    const difference = Math.max(0, target - new Date());
    return [Math.floor(difference / 86400000), Math.floor((difference / 3600000) % 24), Math.floor((difference / 60000) % 60), Math.floor((difference / 1000) % 60)];
  };
  const [time, setTime] = useState(getTime);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryYear, setGalleryYear] = useState("2026");
  const [headerVisible, setHeaderVisible] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  useEffect(() => {
    const timer = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!selectedPhoto) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedPhoto]);
  useEffect(() => {
    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 40) setHeaderVisible(true);
      else if (currentY > previousY + 4) setHeaderVisible(false);
      else if (currentY < previousY - 4) setHeaderVisible(true);
      previousY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return <>
    <header className={headerVisible ? "site-header" : "site-header header-hidden"}>
      <a className="brand" href="#home" aria-label="মাইতি পাড়া রথযাত্রা — বাড়ি"><img className="brand-logo" src="/originallogo.jpeg" alt="মাইতি পাড়া সর্বজনীন রথযাত্রার লোগো" /></a>
      <div className="header-welcome" role="status" aria-live="polite"><p><span>🚩</span><span>জয়</span><span>জগন্নাথ</span><span>🚩</span><span>মাইতি</span><span>পাড়া</span><span>সার্বজনীন</span><span>রথযাত্রা</span><span>উৎসব</span></p></div>
      <button className="menu-toggle" aria-label="মেনু খুলুন" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✕" : "☰"}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="প্রধান নেভিগেশন">
        <a href="#home" onClick={closeMenu}>প্রচ্ছদ</a><a href="#utsab" onClick={closeMenu}>উৎসব</a><a href="#tradition" onClick={closeMenu}>ঐতিহ্য</a><a href="#gallery" onClick={closeMenu}>স্মৃতি</a><a href="#history" onClick={closeMenu}>আমাদের কথা</a><a className="nav-cta" href="#schedule" onClick={closeMenu}>উৎসবের দিনগুলি <span>↗</span></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-image" role="img" aria-label="উৎসবের সাজে রঙিন রথ" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow light"><span /> ভক্তি • ঐতিহ্য • একতার উৎসব</p><p className="hero-kicker">জয় জগন্নাথ</p><h1>রথের দড়িতে<br /><em>একসাথে</em> আমরা</h1><p className="hero-copy">প্রভুর রথযাত্রায় মিলুক পাড়ার সব পথ, সব মন।<br />মাইতি পাড়ার প্রাণের উৎসবে আপনাকে সাদর আমন্ত্রণ।</p><a className="button button-gold" href="#utsab">উৎসবে যোগ দিন <span>↗</span></a></div>
        <div className="hero-note"><span className="note-line" /> মাইতি পাড়া · পশ্চিমবঙ্গ</div><div className="hero-stamp">শুভ<br /><b>রথযাত্রা</b><br />২০২৭</div>
      </section>

      <section className="welcome section-pad" id="utsab"><div className="welcome-art"><img src="/774668337_122107943193427363_6276744650976261950_n.jpg" alt="ফুলে সাজানো মাইতি পাড়ার রথ, ২০২৬" /><div className="art-caption"><span className="art-year">২০২৬</span><br />রথের সাজে<br />পাড়ার ভালোবাসা</div></div><div className="welcome-copy"><p className="eyebrow"><span /> আমাদের প্রাণের উৎসব</p><h2>রথযাত্রা মানে<br /><em>ঘরে ফেরার ডাক।</em></h2><p>মাইতি পাড়ার রথযাত্রা শুধু একটি উৎসব নয়—এ আমাদের শিকড়, আমাদের মিলন, আর প্রজন্ম থেকে প্রজন্মে বয়ে চলা ভালোবাসার গল্প। প্রভু জগন্নাথ, বলভদ্র ও সুভদ্রার রথের সঙ্গে পথ চলে আমাদের গোটা পাড়া।</p><a className="text-link" href="#history">আমাদের পথচলার গল্প <span>⟶</span></a></div></section>

      <section className="countdown-band"><div><p className="eyebrow light"><span /> দিন গুনছি একসাথে</p><h2>রথযাত্রার আর কত দেরি?</h2><p className="countdown-date">৫ জুলাই ২০২৭ <i>·</i> সোমবার</p></div><div className="countdown" aria-label="রথযাত্রা পর্যন্ত বাকি সময়">{time.map((n, i) => <div className="time-unit" key={i}><strong>{bn(String(n).padStart(2, "0"))}</strong><span>{["দিন", "ঘণ্টা", "মিনিট", "সেকেন্ড"][i]}</span></div>)}</div><span className="band-wheel" aria-hidden="true">✺</span></section>

      <section className="traditions section-pad" id="tradition"><div className="section-heading"><div><p className="eyebrow"><span /> উৎসবের রীতি</p><h2>যে আনন্দ <em>আমাদের আপন।</em></h2></div><p>ভক্তি আর বাংলার চিরচেনা উৎসবের রঙে<br />রথযাত্রার প্রতিটি মুহূর্ত আপন হয়ে ওঠে।</p></div><div className="tradition-grid">{traditions.map((item, i) => <article className="tradition-card" key={item.title}><span className="card-number">০{i + 1}</span><div className="tradition-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p><span className="card-rule" /></article>)}</div></section>

      <section className="photo-gallery section-pad" id="gallery">
        <div className="section-heading gallery-heading"><div><p className="eyebrow"><span /> {galleryYear === "video" ? "উৎসবের ভিডিও" : `রথযাত্রা ${bn(galleryYear)}`}</p><h2>আমাদের <em>স্মৃতির অ্যালবাম।</em></h2></div><p>রথের পথে, পাড়ার মানুষের সঙ্গে—<br />২০২৬-এর কিছু প্রিয় মুহূর্ত।</p></div>
        <div className="gallery-filters" role="group" aria-label="ছবি বা ভিডিও বাছুন">{["2026", "2025", "2024", "video"].map((year) => <button className={galleryYear === year ? "gallery-filter active" : "gallery-filter"} key={year} onClick={() => setGalleryYear(year)} aria-pressed={galleryYear === year}>{year === "video" ? "ভিডিও" : bn(year)}</button>)}</div>
        {galleryYear === "video" ? <div className="video-grid">{galleryVideos.map((video) => <figure className="gallery-video" key={video.src}><video controls preload="metadata" playsInline aria-label={video.caption}><source src={video.src} type="video/mp4" />আপনার ব্রাউজারে ভিডিও চালানো যাচ্ছে না।</video><figcaption>{video.caption}</figcaption></figure>)}</div> : <div className={`gallery-grid gallery-grid-${galleryYear}`}>{galleryPhotos.filter((photo) => photo.year === galleryYear).map((photo, index) => <figure className={`gallery-photo ${photo.className}`} key={photo.src}><button className="gallery-open" type="button" onClick={() => setSelectedPhoto(photo)} aria-label={`${photo.caption} — বড় করে দেখুন`}><img src={photo.src} alt={photo.alt} loading={index > 2 ? "lazy" : "eager"} /></button><figcaption><span>{photo.caption}</span><span className="gallery-index">{bn(String(index + 1).padStart(2, "0"))}</span></figcaption></figure>)}</div>}
      </section>

      <section className="history section-pad" id="history"><div className="history-intro"><p className="eyebrow light"><span /> পাড়ার পথচলা</p><h2>একটি রথ,<br /><em>অগণিত গল্প।</em></h2><p>২০১৮-র ছোট্ট উদ্যোগ আজ হয়ে উঠেছে সবার ভালোবাসার উৎসব। এই পথ আমাদের সকলের।</p><a className="button button-outline" href="#schedule">উৎসবের দিনগুলি <span>↗</span></a></div><div className="timeline">{milestones.map((item) => <article className="milestone" key={item.year}><span className="milestone-dot" /><span className="milestone-year">{item.year}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>

      <section className="schedule section-pad" id="schedule"><div className="schedule-title"><p className="eyebrow"><span /> দিনক্ষণ</p><h2>উৎসবের <em>দিনগুলি।</em></h2><p>পঞ্জিকা ও স্থানীয় আয়োজন অনুযায়ী সময়ে পরিবর্তন হতে পারে।</p></div><div className="schedule-list"><article><span className="schedule-day">০৪</span><div><small>জুলাই · রবিবার</small><h3>নেত্রোৎসব ও মঙ্গল আরতি</h3></div><span className="schedule-time">সকাল ৭টা</span></article><article className="featured-event"><span className="schedule-day">০৫</span><div><small>জুলাই · সোমবার</small><h3>শুভ রথযাত্রা ও মহাপ্রসাদ</h3></div><span className="schedule-time">সকাল ৯টা</span></article><article><span className="schedule-day">১৩</span><div><small>জুলাই · মঙ্গলবার</small><h3>উল্টো রথযাত্রা</h3></div><span className="schedule-time">বিকেল ৪টা</span></article></div></section>

      <section className="invite"><div className="invite-inner"><p className="eyebrow light"><span /> এসো, একসাথে পথ চলি</p><h2>রথের দড়িতে<br /><em>হাত রাখবেন তো?</em></h2><p>আপনার উপস্থিতিতেই পূর্ণ হবে আমাদের উৎসব।</p><a className="button button-gold" href="mailto:namaskar@maitipara.org?subject=রথযাত্রায়%20যোগদান">যোগাযোগ করুন <span>↗</span></a><div className="invite-mandala" aria-hidden="true">✺</div></div></section>
    </main>

    {selectedPhoto && <div className="lightbox" role="presentation" onClick={() => setSelectedPhoto(null)}><div className="lightbox-panel" role="dialog" aria-modal="true" aria-label={selectedPhoto.alt} onClick={(event) => event.stopPropagation()}><button className="lightbox-close" type="button" onClick={() => setSelectedPhoto(null)} aria-label="বন্ধ করুন">×</button><img src={selectedPhoto.src} alt={selectedPhoto.alt} /><p>{selectedPhoto.caption}<span> · {bn(selectedPhoto.year)}</span></p></div></div>}    <footer className="footer"><a className="brand footer-brand" href="#home"><img className="brand-logo" src="/originallogo.jpeg" alt="মাইতি পাড়া সর্বজনীন রথযাত্রার লোগো" /></a><p>ভক্তিতে বাঁধা, ভালোবাসায় গড়া।</p><a className="back-top" href="#home">উপরে ফিরুন ↑</a><div className="footer-bottom"><span>© ২০২৭ মাইতি পাড়া সর্বজনীন রথযাত্রা</span><span>জয় জগন্নাথ 🙏</span></div></footer>
  </>;
}

export default App;
