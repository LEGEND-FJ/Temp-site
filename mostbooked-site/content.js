/* =====================================================
   MOSTBOOKED — SITE CONTENT
   Edit anything in this file to update the website.
   Do NOT remove commas, quotes, or curly braces {}.
   Just change the text between the quotes " "
   ===================================================== */

const SITE = {

  // ---------- BRAND ----------
  brand: {
    name: "MOSTBOOKED",
    tagline: "Ndubuaku Odira — Documentary Filmmaker & Storyteller",
    email: "info@mostbooked.com",
    location: "Lagos · Dubai · London",
    year: "2026"
  },

  // ---------- HOMEPAGE HERO ----------
  hero: {
    headline_line1: "We don't film moments.",
    headline_line2_italic: "We uncover the story inside them.",
    subtext: "Mostbooked is a documentary and content studio built around one instinct: find the story first, then point the camera. We've told stories across Lagos, Dubai, London, and Barbados — for brands, public figures, and events that trust the same eye for the same reason.",
    stat1_number: "Nigeria · UAE · UK",
    stat1_label: "Based in Lagos, working globally",
    stat2_number: "3",
    stat2_label: "Ways to work together, one studio"
  },

  // ---------- CREDITS REEL (scrolling names under hero) ----------
  credits: [
    { client: "Obi Cubana", project: "Chieftaincy Documentary" },
    { client: "Kamaru Usman", project: "MMA Promotion Film" },
    { client: "Davido", project: "Dubai Concert Coverage" },
    { client: "Flavour N'Abania", project: "UK Tour Documentary" },
    { client: "Mostbooked Podcast", project: "Guest Series" }
  ],

  // ---------- FOUR CHAPTERS (homepage split) ----------
  chapters: [
    {
      number: "Chapter 01",
      title: "A story, told properly.",
      description: "Documentary filmmaking for people, brands, and places worth telling right — full narrative arc, not just footage.",
      linkText: "See the films",
      linkHref: "films.html"
    },
    {
      number: "Chapter 02",
      title: "I need my event or brand shot.",
      description: "Event coverage, commercials, and highlight reels — the production arm of Mostbooked, built for brands and creators who need it done right.",
      linkText: "See production work",
      linkHref: "production.html"
    },
    {
      number: "Chapter 03",
      title: "I want a YouTube channel that actually grows.",
      description: "Full-service channel management — strategy, shooting, editing, packaging, upload. We build creators, not just content.",
      linkText: "See channel services",
      linkHref: "youtube.html"
    },
    {
      number: "Chapter 04",
      title: "I want to be part of the podcast.",
      description: "The Mostbooked Podcast — candid, documentary-style conversations. Pitch yourself as a guest or a collaborator.",
      linkText: "Listen & pitch",
      linkHref: "podcast.html"
    }
  ],

  // ---------- FILMS / SELECTED WORK ----------
  films: [
    { year: "2023", title: "Dubai Concert Coverage", client: "Davido", tag: "Event / Production" },
    { year: "2023–2024", title: "O2 Arena, London", client: "Asake", tag: "Event / Production" },
    { year: "2025", title: "Chieftaincy", client: "Obi Cubana", tag: "Documentary" },
    { year: "2024", title: "Nigeria MMA Promotion", client: "Kamaru Usman", tag: "Documentary" },
    { year: "2026", title: "Odogwu Builds a City", client: "Obi Cubana", tag: "Documentary" },
    { year: "2025", title: "Quiet Giant", client: "Flavour N'Abania", tag: "Documentary" },
    { year: "Ongoing", title: "Mostbooked Podcast", client: "Various Guests", tag: "Podcast" }
  ],

  // ---------- ABOUT / TIMELINE ----------
  about: {
    headline: "From a design tablet in 2012 to documentaries across three continents.",
    body: "Mostbooked didn't start as a video business. It started as a way of seeing — one that moved through graphic design, photography, and eventually a camera, without ever changing what it was actually for: telling a story properly.",
    timeline: [
      { year: "2012", desc: "OK Arts — graphic design, the first eye for composition" },
      { year: "2015", desc: "Photography in Ghana — learning to wait for the moment" },
      { year: "2018", desc: "Videography in Lagos — Mostbooked begins" },
      { year: "2023", desc: "International expansion — Dubai, UK, global clients" },
      { year: "Now", desc: "Documentary-first, across Nigeria, the UAE, and beyond" }
    ]
  },

  // ---------- ABOUT PAGE ----------
  aboutPage: {
    eyebrow: "About",
    headline: "I'm Ndubuaku Odira. Most people know the work as Mostbooked.",
    photoCaption: "[ Your photo goes here — see note in README ]",
    paragraphs: [
      "I didn't start with a camera. I started with a design tablet in 2012, learning how to arrange a frame before I ever filmed one. By 2015 I'd moved into photography, shooting in Ghana, learning to wait — really wait — for the moment that told the truth about a person or a place. By 2018, back in Lagos, the camera picked up video, and Mostbooked became the name for something bigger than any single service: a way of seeing.",
      "Since then, the work has taken me from event stages in Dubai to O2 Arena in London, from chieftaincy ceremonies in Nigeria to distilleries in Barbados. I've sat across from Obi Cubana, Kamaru Usman, Davido, Asake, and Flavour N'Abania — not just to point a camera at famous people, but to find what's true underneath the moment, and tell it properly.",
      "That's really what Mostbooked is. Not a videography service — a studio built around one belief: everyone and everywhere has a story worth telling right, and most people simply don't have the patience, or the eye, to find it before they start filming.",
      "I still shoot events, commercials, and highlight reels — that work is real, and I take it seriously. But documentary is where I do my deepest work, and it's the reason clients keep coming back for more than just footage.",
      "If you're looking for someone to tell your story, your brand's story, or the story of a place you love — I'd like to hear it."
    ]
  },

  // ---------- FOOTER CTA ----------
  footerCta: {
    headline: "Got a story worth telling?",
    buttonText: "Start a project"
  },

  // =====================================================
  // INNER PAGE CONTENT
  // =====================================================

  // ---------- PRODUCTION PAGE (Chapter 02) ----------
  productionPage: {
    eyebrow: "Chapter 02",
    headline: "Events, commercials, highlight films — shot with a documentary eye.",
    intro: "This is the production arm of Mostbooked: the same instinct for story, applied to the work that has a deadline and a deliverable. Weddings, brand shoots, corporate events, commercials, highlight reels.",
    services: [
      { title: "Event Coverage", desc: "Full-day shoots for weddings, launches, concerts, and private events — multi-camera where needed, always story-led." },
      { title: "Commercials & Brand Films", desc: "Short-form brand content built to convert — from concept to final cut." },
      { title: "Highlight Reels", desc: "Fast-turnaround edits for social — the 60-90 second version of the day, made to be shared immediately." },
      { title: "Corporate & Behind-the-Scenes", desc: "Documentary-style coverage of company milestones, launches, and internal culture content." }
    ],
    ctaText: "Book a production shoot"
  },

  // ---------- YOUTUBE MANAGEMENT PAGE (Chapter 03) ----------
  youtubePage: {
    eyebrow: "Chapter 03",
    headline: "We don't just film your channel. We build it.",
    intro: "Full-service YouTube management for creators and public figures — from the first idea to the published upload. Mostbooked takes a percentage of what the channel earns, so the incentive is growth, not just delivery.",
    services: [
      { title: "Strategy & Ideation", desc: "Content pillars, episode ideas, and a posting rhythm built around what your audience actually wants." },
      { title: "Shooting", desc: "Full production — solo talking-head, podcast setup, or on-location documentary-style shoots." },
      { title: "Packaging", desc: "Titles, thumbnails, and hooks engineered for click-through, tested against what's already working in your niche." },
      { title: "Editing & Upload", desc: "Full post-production and scheduled publishing, so the channel runs even when you're not thinking about it." }
    ],
    ctaText: "Apply for channel management"
  },

  // ---------- PODCAST PAGE (Chapter 04) ----------
  podcastPage: {
    eyebrow: "Chapter 04",
    headline: "The Mostbooked Podcast.",
    intro: "Candid, documentary-style conversations — not press-junket interviews. Guests range from creators and entrepreneurs to public figures with a story worth sitting down for.",
    episodes: [
      { title: "I Recorded My Father's Regret So I Wouldn't Inherit It", desc: "A Father's Day episode — a candid conversation with my own father." },
      { title: "Dr. Princess Kelechi Oghene", desc: "A four-act conversation on purpose, medicine, and public life." },
      { title: "Sefi", desc: "A conversation with one of the internet's most multi-faceted creators." }
    ],
    ctaText: "Pitch yourself as a guest"
  }

};
