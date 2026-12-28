Please rewrite my static website from scratch so it looks like a student who is just learning web development made it. Keep it plain and simple. It should not look professional or heavily designed, and the code should be easy to understand at a glance.

## Files (exactly these 7, with these names)
1. `index.html`
2. `resume-chess.html`
3. `resume2.html`
4. `css/style.css`
5. `css/chess.css`
6. `css/football.css`
7. `js/script.js`

Images: `images/person1.jpg` (person 1) and `images/person2.jpg` (person 2).

## Allowed tools
- HTML, CSS, and Bootstrap 5.3 **CSS only**, loaded from a CDN
- No Bootstrap JS and no `data-bs-*` attributes
- jQuery from a CDN is allowed. Do not use any other library, any framework, or any build tool.

## Content
- `index.html`: a team name, one line of instructions, and 2 cards. Each card has a photo, name, job title, one short sentence, and a button to that person's resume page. The first card links to `resume-chess.html` and the second links to `resume2.html`.
- Both resume pages use the same layout: a navbar at the top and 3 sections.
  - About: photo, name, job title, and a 2-3 sentence introduction
  - Experience & Skills: 2-3 experience or education entries as a plain list, plus skills as small tags (for example `<span class="badge">`) that are easy to copy and paste to add more
  - Contact: Email, GitHub, LinkedIn, and phone as a plain list
- Do not use real personal data. Use short placeholders such as `Your Name` and `your@email.com`, and put a short `<!-- EDIT -->` comment at each spot I need to change.

## Themes (keep them as simple as possible)
- `chess.css`: change colors only. Use a cream background, and lavender for headings, buttons, and the navbar. Put a ♟ in front of each heading, typed directly into the HTML.
- `football.css`: change colors only. Use a cream background, and mint green for headings, buttons, and the navbar. Put a ⚽ in front of each heading, typed directly into the HTML.
- Each theme file should be about 30 lines or fewer.
- No checkerboard pattern, no field lines, and no other decorations.

## Responsive
- It must work at 360, 768, and 1200px wide with no horizontal scrollbar.
- Use the Bootstrap grid (`container`, `row`, `col-md-6`, etc.) for the column layout.
- The resume navbar uses a hand-written `position: fixed`. On mobile, show a "☰ Menu" button that opens and closes the menu with jQuery `.toggle()` or `.slideToggle()`.
- Add `html { scroll-behavior: smooth; }` and a `scroll-margin-top` on sections so the navbar does not cover the headings.

## JavaScript (`script.js` about 25 lines or fewer)
- The mobile Menu button opens and closes the menu, and clicking a link closes the menu.
- On scroll, add an `active` class to the nav link for the section currently in view. Use `$(window).scroll()` and `offset().top` in a straightforward way, with no optimization.

## Code style (important)
- Keep the code short and direct. `style.css` should be about 80-120 lines.
- Use Bootstrap classes as much as possible and write custom CSS only where needed.
- Use simple class names such as `.navbar-custom`, `.profile-img`, and `.card-person`. No BEM.
- Write colors as plain hex values. Do not build a CSS variable system. If you use variables, use no more than 3-4.
- Do not use gradients, decorative `::before`/`::after`, animations, `backdrop-filter`, `clamp()`, or complex selectors.
- Use only light shadows and rounded corners, or just Bootstrap's `shadow-sm` and `rounded` classes.
- Keep comments few and short, in simple English such as `<!-- about -->`. No `=====` banner comments.
- No skip link, `aria-labelledby`, or `aria-current`. Image `alt` text is enough.
- Keep placeholders and page text short and plain. No polished marketing-style copy.

## How to deliver
Send the code **one file at a time**, giving the full code for that file, and wait for me to type "next" before sending the next file. Under each file's code, explain it in Thai in no more than 2-3 lines.