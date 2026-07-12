"use client";

import { useEffect, useState } from "react";

const whatsapp = "https://wa.me/994502097417";

const collections = [
  { number: "01", title: "Sevgi & Romantika", text: "Hisslərin ən zərif ifadəsi", tone: "rose" },
  { number: "02", title: "Ad günü", text: "Unudulmaz bir sürpriz", tone: "cream" },
  { number: "03", title: "Sadəcə belə", text: "Səbəbsiz sevinc üçün", tone: "wine" },
];

const products = [
  { name: "Blush Symphony", note: "Qızılgül · Sprey gül", price: "95 AZN", old: "120 AZN", image: "/images/rossa-bouquet.png", position: "50% 48%" },
  { name: "Róssa Signature", note: "Hortensiya · Ranunkulus", price: "150 AZN", image: "/images/rossa-hero.png", position: "72% 48%" },
  { name: "Blue Serenity", note: "Hortensiya · Delfinium", price: "150 AZN", old: "200 AZN", image: "/images/rossa-ivory-ai.png", position: "50% 50%" },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    let ticking = false;

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting)),
      { threshold: 0.16, rootMargin: "0px 0px -6%" },
    );
    document.querySelectorAll(".reveal").forEach((element) => reveal.observe(element));

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        document.documentElement.dataset.scroll = currentY > previousY ? "down" : "up";
        document.documentElement.style.setProperty("--scroll-y", `${currentY}px`);
        previousY = currentY;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      reveal.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main>
      <div className="announcement">Bakı daxilində eyni gün çatdırılma <span>09:00 — 22:00</span></div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Róssa ana səhifə">
          <span>RÓSSA</span><small>FLOWERS</small>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Əsas naviqasiya">
          <a href="#collections" onClick={() => setMenuOpen(false)}>Kolleksiyalar</a>
          <a href="#bestsellers" onClick={() => setMenuOpen(false)}>Bestsellerlər</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Haqqımızda</a>
          <a href="#delivery" onClick={() => setMenuOpen(false)}>Çatdırılma</a>
        </nav>
        <div className="header-actions">
          <a className="language" href="#">AZ <span>⌄</span></a>
          <a className="order-link" href={whatsapp} target="_blank" rel="noreferrer">Sifariş et <Arrow /></a>
          <button className="menu-button" type="button" aria-label="Menyunu aç" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <i /><i />
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <img className="hero-image" src="/images/rossa-hero.png" alt="RÓSSA üçün çəhrayı və krem güllərdən zərif kompozisiya" fetchPriority="high" decoding="async" />
        <div className="hero-wash" />
        <div className="petal petal-one" /><div className="petal petal-two" />
        <div className="hero-copy reveal">
          <p className="eyebrow">Bakı · 28 May</p>
          <h1>Hisslərinizi<br /><em>gülə</em> çeviririk.</h1>
          <p className="hero-text">Hər buket bir duyğudur. RÓSSA onu sizin üçün zərif detallarla, sevgi ilə hazırlayır.</p>
          <div className="hero-buttons">
            <a className="button dark" href="#bestsellers">Buketi seç <Arrow /></a>
            <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp ilə sifariş <Arrow /></a>
          </div>
        </div>
        <div className="hero-proof reveal">
          <strong>4.1K+</strong><span>Instagram<br />icması</span>
        </div>
        <div className="scroll-cue"><span>Aşağı sürüşdür</span><i /></div>
      </section>

      <section className="manifesto section-pad reveal" id="story">
        <p className="eyebrow">RÓSSA dünyası</p>
        <h2>Güllər keçib gedir.<br /><em>Hisslər qalır.</em></h2>
        <div className="manifesto-row">
          <p>Biz sadəcə buket hazırlamırıq. Sözlə ifadə edə bilmədiyiniz hissləri rəngə, qoxuya və zərif bir xatirəyə çeviririk.</p>
          <div className="signature">Róssa<span>with love</span></div>
        </div>
      </section>

      <section className="collections section-pad" id="collections">
        <div className="section-head reveal">
          <div><p className="eyebrow">Hissə görə seç</p><h2>Hər an üçün<br /><em>bir buket.</em></h2></div>
          <p>Doğru sözləri tapmaq çətin olanda, çiçəklər sizin üçün danışsın.</p>
        </div>
        <div className="collection-stack">
          {collections.map((item, index) => (
            <a className={`collection-card ${item.tone} reveal scatter-${index + 1}`} href="#bestsellers" key={item.title}>
              <span className="collection-no">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <Arrow />
            </a>
          ))}
        </div>
      </section>

      <section className="bestsellers section-pad" id="bestsellers">
        <div className="section-head reveal">
          <div><p className="eyebrow">Ən çox seçilənlər</p><h2>RÓSSA <em>favoritləri</em></h2></div>
          <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Bütün kataloq <Arrow /></a>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className={`product-card reveal scatter-${index + 1}`} key={product.name}>
              <a className="product-image" href={whatsapp} target="_blank" rel="noreferrer">
                <img src={product.image} alt={product.name} loading={index === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: product.position }} />
                {index === 0 && <span className="badge">Bestseller</span>}
                <span className="product-cta">Sifariş et <Arrow /></span>
              </a>
              <div className="product-info">
                <div><h3>{product.name}</h3><p>{product.note}</p></div>
                <div className="price">{product.old && <del>{product.old}</del>}<strong>{product.price}</strong></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="delivery" id="delivery">
        <div className="delivery-orbit reveal"><span>28</span><small>MAY</small></div>
        <div className="delivery-copy reveal">
          <p className="eyebrow">Bu gün sifariş et</p>
          <h2>Bu gün<br /><em>sevdiyini sevindir.</em></h2>
          <p>Buketiniz floristin əl işi ilə hazırlanır və Bakı daxilində seçdiyiniz ünvana qayğı ilə çatdırılır.</p>
          <a className="button light" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp-da yaz <Arrow /></a>
        </div>
        <div className="delivery-steps reveal">
          <div><span>01</span><p>Buketi seç</p></div>
          <div><span>02</span><p>Detalları yaz</p></div>
          <div><span>03</span><p>Biz çatdıraq</p></div>
        </div>
      </section>

      <section className="visit section-pad reveal">
        <div>
          <p className="eyebrow">Bizi ziyarət et</p>
          <h2>Güllərin arasında<br /><em>bir az dayan.</em></h2>
        </div>
        <div className="visit-details">
          <p>Süleyman Rəhimov küç. 157<br />28 May, Bakı</p>
          <p>Hər gün<br />09:00 — 22:00</p>
          <a className="circle-link" href="https://maps.google.com/?q=Suleyman+Rehimov+157+Baku" target="_blank" rel="noreferrer" aria-label="Xəritədə bax"><Arrow /></a>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <div className="footer-brand"><span>RÓSSA</span><small>FLOWERS</small></div>
          <p>Hissləri gülə çeviririk.</p>
          <div className="socials"><a href="https://www.instagram.com/rossa.flowers/" target="_blank" rel="noreferrer">Instagram</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 RÓSSA Flowers</span><span>Demo website concept</span><a href="#top">Yuxarı ↑</a></div>
      </footer>

      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp ilə sifariş et"><span>WhatsApp</span><Arrow /></a>
    </main>
  );
}
