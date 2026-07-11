MOSTBOOKED WEBSITE — HOW TO USE
================================

WHAT'S IN THIS FOLDER
----------------------
index.html         → Homepage
films.html          → Chapter 01: Documentary work
production.html     → Chapter 02: Events, commercials, highlights
youtube.html        → Chapter 03: YouTube channel management
podcast.html        → Chapter 04: The Mostbooked Podcast
about.html          → About page — your story, with a photo slot
content.js          → ALL your text lives here. Edit this to change anything.
assets/style.css    → Visual design (colors, fonts, spacing). Don't touch unless you want a different look.
assets/render.js    → Logic that builds the pages from content.js. Don't touch.


HOW TO UPLOAD TO YOUR DOMAIN
------------------------------
This is a plain HTML/CSS/JS site — no build step, no installation needed.

1. Log into your hosting provider (GoDaddy, Namecheap, Hostinger, etc.) or your host's
   file manager / FTP tool (e.g. cPanel > File Manager, or an FTP client like FileZilla).
2. Find the folder called "public_html" or "www" or "htdocs" — this is your site's root.
3. Upload EVERY file and folder from this package into that root folder, keeping the
   "assets" folder intact (don't rename it or move files out of it).
4. Visit your domain — the homepage (index.html) will load automatically.

If you're using a host like Vercel or Netlify instead: just drag this whole folder
into their upload area. Nothing else needed.


HOW TO EDIT CONTENT (NO CODING NEEDED)
----------------------------------------
Open "content.js" in any plain text editor (Notepad, TextEdit, VS Code, or even
your hosting file manager's built-in editor).

Every piece of text on the site is inside quotes " " next to a label.
Example:

    hero: {
      headline_line1: "Every place has a story.",
      ...
    }

To change the homepage headline, just change the words between the quotes.
DO NOT delete commas ( , ), quotes ( " " ), or curly braces ( { } ) — the page
will break if those are removed. If you're ever unsure, make a copy of content.js
before editing, so you can always go back.

Adding a new film to the Films page: copy one full line inside the "films: [ ]"
list and change the year/title/client/tag. Same pattern for credits, chapters,
services, and podcast episodes — copy a block, edit the words, keep the punctuation.


ADDING REAL PHOTOS/VIDEO
--------------------------
Right now the site is text-only (fast-loading, no missing-image risk).
To add real imagery: drop image files into the "assets" folder, then ask
whoever's helping you (or Claude) to reference them in the relevant page —
for example, a hero background image or thumbnails next to each film title.


DOMAIN / EMAIL
----------------
The footer email and location are set in content.js under "brand:".
Update those to your real contact details before publishing.


ADDING YOUR PHOTO TO THE ABOUT PAGE
--------------------------------------
The About page currently shows a placeholder box where your photo should go.
To add it:
1. Put your photo file (e.g. odira-portrait.jpg) into the "assets" folder.
2. Open content.js, find "aboutPage" near the bottom, and replace the
   "photoCaption" line with an actual image tag, for example:

     photoCaption: '<img src="assets/odira-portrait.jpg" style="width:100%;height:100%;object-fit:cover;">',

3. Save and re-upload. A portrait-orientation photo (taller than wide) works
   best — ideally you on-set with a camera, or a strong editorial headshot.

This same pattern (adding an <img> tag into content.js) works anywhere else
you want a real photo — hero background, film thumbnails, chapter cards.
If you're not comfortable editing this yourself, send me the photos and I'll
wire them in for you.
