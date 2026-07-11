/* =====================================================
   MOSTBOOKED — SITE RENDER LOGIC
   You shouldn't need to edit this file.
   Edit content.js instead.
   ===================================================== */

function renderNav(activePage){
  const links = [
    { href: "index.html", label: "Home" },
    { href: "films.html", label: "Films" },
    { href: "production.html", label: "Production" },
    { href: "youtube.html", label: "YouTube" },
    { href: "podcast.html", label: "Podcast" },
    { href: "about.html", label: "About" }
  ];
  const linksHtml = links
    .filter(l => l.href !== "index.html")
    .map(l => `<a href="${l.href}" class="${activePage===l.href ? 'active':''}">${l.label}</a>`)
    .join("");

  document.getElementById("nav-slot").innerHTML = `
    <nav>
      <a href="index.html" class="logo">${SITE.brand.name.slice(0,4)}<span>${SITE.brand.name.slice(4)}</span></a>
      <div class="nav-links">${linksHtml}</div>
      <a href="index.html#footer" class="nav-cta">Book a project</a>
    </nav>
  `;
}

function renderReel(){
  const slot = document.getElementById("reel-slot");
  if(!slot) return;
  const items = SITE.credits.map(c => `<span><b>${c.client}</b> ${c.project}</span>`).join("");
  slot.innerHTML = `
    <div class="reel-wrap">
      <div class="reel">${items}${items}</div>
    </div>
  `;
}

function renderFooter(){
  document.getElementById("footer-slot").innerHTML = `
    <footer id="footer">
      <h2>${SITE.footerCta.headline}</h2>
      <button class="footer-cta" onclick="window.location.href='mailto:${SITE.brand.email}'">${SITE.footerCta.buttonText} →</button>
      <div class="footer-bottom">
        <div>${SITE.brand.name} © ${SITE.brand.year}</div>
        <div>${SITE.brand.location}</div>
        <div>${SITE.brand.email}</div>
      </div>
    </footer>
  `;
}

/* ---------- HOMEPAGE ---------- */
function renderHome(){
  document.getElementById("hero-slot").innerHTML = `
    <section class="hero">
      <div class="hero-eyebrow">${SITE.brand.tagline}</div>
      <h1>${SITE.hero.headline_line1}<br><em>${SITE.hero.headline_line2_italic}</em></h1>
      <p class="hero-sub">${SITE.hero.subtext}</p>
      <div class="hero-meta">
        <div><b>${SITE.hero.stat1_number}</b>${SITE.hero.stat1_label}</div>
        <div><b>${SITE.hero.stat2_number}</b>${SITE.hero.stat2_label}</div>
      </div>
      <div class="scroll-cue"><div class="bar"></div>Scroll</div>
    </section>
  `;

  document.getElementById("chapters-slot").innerHTML = `
    <section class="chapters" id="chapters">
      <div class="section-head">
        <span class="eyebrow">Four ways in</span>
        <h2>Whatever brought you here, there's a chapter for it.</h2>
      </div>
      <div class="chapter-grid">
        ${SITE.chapters.map(ch => `
          <a href="${ch.linkHref}" class="chapter">
            <div class="chapter-num">${ch.number}</div>
            <div>
              <h3>${ch.title}</h3>
              <p>${ch.description}</p>
            </div>
            <div class="chapter-arrow">${ch.linkText} →</div>
          </a>
        `).join("")}
      </div>
    </section>
  `;

  renderFilms();
  renderAbout();
}

/* ---------- FILMS (used on homepage + films.html) ---------- */
function renderFilms(){
  const slot = document.getElementById("films-slot");
  if(!slot) return;
  slot.innerHTML = `
    <section class="films" id="films">
      <div class="section-head">
        <span class="eyebrow">Selected work</span>
        <h2>Stories, not just shoots.</h2>
      </div>
      <div class="film-list">
        ${SITE.films.map(f => `
          <div class="film-row">
            <div class="film-year">${f.year}</div>
            <div class="film-title">${f.title} — <span class="client">${f.client}</span></div>
            <div class="film-tag">${f.tag}</div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

/* ---------- ABOUT (used on homepage) ---------- */
function renderAbout(){
  const slot = document.getElementById("about-slot");
  if(!slot) return;
  slot.innerHTML = `
    <section class="about" id="about">
      <div>
        <h2>${SITE.about.headline}</h2>
        <div class="about-body"><p>${SITE.about.body}</p></div>
      </div>
      <div class="about-timeline">
        ${SITE.about.timeline.map(t => `
          <div class="row"><div class="yr">${t.year}</div><div class="desc">${t.desc}</div></div>
        `).join("")}
      </div>
    </section>
  `;
}

/* ---------- GENERIC INNER PAGE HERO ---------- */
function renderPageHero(data){
  document.getElementById("page-hero-slot").innerHTML = `
    <section class="page-hero">
      <span class="eyebrow">${data.eyebrow}</span>
      <h1>${data.headline}</h1>
      <p class="intro">${data.intro}</p>
    </section>
  `;
}

/* ---------- SERVICE GRID (production.html, youtube.html) ---------- */
function renderServices(data){
  document.getElementById("services-slot").innerHTML = `
    <section class="services">
      <div class="service-grid">
        ${data.services.map(s => `
          <div class="service-card">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

/* ---------- ABOUT PAGE (about.html) ---------- */
function renderAboutPage(){
  const data = SITE.aboutPage;
  document.getElementById("page-hero-slot").innerHTML = `
    <section class="page-hero">
      <span class="eyebrow">${data.eyebrow}</span>
      <h1>${data.headline}</h1>
    </section>
  `;
  document.getElementById("about-page-slot").innerHTML = `
    <section class="about-page">
      <div class="about-photo">${data.photoCaption}</div>
      <div class="about-copy">
        ${data.paragraphs.map(p => `<p>${p}</p>`).join("")}
      </div>
    </section>
  `;
}

/* ---------- EPISODE LIST (podcast.html) ---------- */
function renderEpisodes(data){
  document.getElementById("episodes-slot").innerHTML = `
    <section class="episode-list">
      ${data.episodes.map(e => `
        <div class="episode-row">
          <h3>${e.title}</h3>
          <p>${e.desc}</p>
        </div>
      `).join("")}
    </section>
  `;
}
