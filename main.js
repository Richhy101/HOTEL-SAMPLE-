/* ── Shared components ── */

const HOTEL = {
  name: 'Verdant Manor',
  phone: '+234 800 000 0000',
  email: 'reservations@verdantmanor.ng',
  whatsapp: '2348000000000',
  address: '14 Aba Road, GRA Phase 2, Port Harcourt, Rivers State',
  tagline: 'Where Elegance Meets Serenity',
};

/* ── Inject Nav ── */
function injectNav(activePage) {
  const pages = [
    { href: 'index.html',     label: 'Home' },
    { href: 'rooms.html',     label: 'Rooms' },
    { href: 'gallery.html',   label: 'Gallery' },
    { href: 'dining.html',    label: 'Dining' },
    { href: 'about.html',     label: 'About' },
    { href: 'contact.html',   label: 'Contact' },
  ];

  const links = pages.map(p =>
    `<a href="${p.href}" class="${p.label === activePage ? 'active' : ''}">${p.label}</a>`
  ).join('');

  document.getElementById('nav-placeholder').innerHTML = `
    <nav class="nav">
      <div class="container nav-inner">
        <a href="index.html" class="nav-logo">Verdant<span>Manor</span></a>
        <div class="nav-toggle" id="nav-toggle">
          <span></span><span></span><span></span>
        </div>
        <div class="nav-links" id="nav-links">
          ${links}
          <a href="booking.html" class="nav-book">Book Now</a>
        </div>
      </div>
    </nav>`;

  document.getElementById('nav-toggle').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('open');
  });
}

/* ── Inject Footer ── */
function injectFooter() {
  document.getElementById('footer-placeholder').innerHTML = `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div style="font-family:'Playfair Display',serif;font-size:22px;color:#f5f0e8;">
              Verdant<span style="color:#c8a84b;">Manor</span>
            </div>
            <p>${HOTEL.tagline}. A sanctuary of refined luxury in the heart of Port Harcourt.</p>
          </div>
          <div class="footer-col">
            <h4>Navigate</h4>
            <a href="index.html">Home</a>
            <a href="rooms.html">Rooms & Suites</a>
            <a href="gallery.html">Gallery</a>
            <a href="dining.html">Dining</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
          </div>
          <div class="footer-col">
            <h4>Experiences</h4>
            <a href="#">Spa & Wellness</a>
            <a href="#">Pool Deck</a>
            <a href="#">Business Centre</a>
            <a href="#">Events & Weddings</a>
            <a href="#">Airport Transfer</a>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <a href="tel:${HOTEL.phone}">${HOTEL.phone}</a>
            <a href="mailto:${HOTEL.email}">${HOTEL.email}</a>
            <a href="https://wa.me/${HOTEL.whatsapp}" target="_blank">WhatsApp Us</a>
            <a href="#">${HOTEL.address}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; 2025 Verdant Manor. All rights reserved.</span>
          <span>Port Harcourt, Nigeria</span>
        </div>
      </div>
    </footer>

    <a href="https://wa.me/${HOTEL.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20make%20a%20reservation." 
       class="wa-float" target="_blank" title="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>`;
}

/* ── Scroll fade-in ── */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-in');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ── Run on load ── */
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('nav-placeholder')) injectNav(document.body.dataset.page);
  if (document.getElementById('footer-placeholder')) injectFooter();
  initScrollAnimations();
});
