# Chasing the Sky: A Plain-English Guide to Your Website

This guide explains everything about your website: what each file does, how the pieces fit together, how it meets
each part of the assignment, and how to answer questions about it. You don't need any coding background to follow it.

---

## 1. The 30-second version

- Your site is a **storm photography log** called *Chasing the Sky*, built from your four storm photos.
- It has **four pages**: Home, Gallery, Safety and Contact.
- Its layout is modeled on the template site, **pghayad.github.io**: a menu bar along the top, a big photo and title,
  grey bars between sections, boxes with text and a photo side by side, a dark band near the bottom, and a footer.
- It's built with the three standard languages of the web:
  - **HTML** is the *content*: the words, photos, links, table and form.
  - **CSS** is the *look*: colors, font, spacing, and the layout on different screen sizes.
  - **JavaScript** is the *behavior*: things that happen when you click, such as checking the form or enlarging a photo.

A good way to picture it is a house. HTML is the walls and furniture, CSS is the paint and decoration, and JavaScript
is the electricity that makes the light switches work.

---

## 2. How to look at your site

**On your own computer:** open the project folder and double-click `index.html`. It opens in your web browser, and
every link and photo works with no internet connection or special software.

**To see the phone version:** make the browser window narrow. At small sizes the menu collapses into a single
"menu" button (☰), and the photos stack in one column.

---

## 3. What's in the folder

```
luke_final/
├── index.html        ← Home page (the first page; it must be called index.html)
├── gallery.html      ← Gallery page: the four photos, click to enlarge
├── safety.html       ← Safety page: storm tips and two tables
├── contact.html      ← Contact page: the storm report form
├── css/
│   └── styles.css    ← ALL the styling for every page (one file)
├── js/
│   ├── theme.js      ← Light/dark color switcher
│   └── main.js       ← Menu button, photo enlarger, form checking
├── images/           ← The resized photos the site uses
│   ├── storm-highway.jpg        storm-highway-thumb.jpg
│   ├── shelf-cloud.jpg          shelf-cloud-thumb.jpg
│   ├── coastal-flood.jpg        coastal-flood-thumb.jpg
│   └── hail.jpg                 hail-thumb.jpg
├── originals/        ← Your full-size iPhone photos (backup only, do NOT upload)
└── GUIDE.md          ← This guide (not part of the website)
```

Why it's organized this way:

- **Pages sit at the top level**, and supporting files are grouped into folders by type (`css`, `js`, `images`). This
  is the standard way to lay out a website, and it's what "logical file structure" in the rubric means.
- **All file names are lowercase with no spaces**, as the assignment asks. Spaces and capital letters in file names
  break links on many web servers.
- **The homepage is `index.html`.** Web servers automatically show the file with that name when someone visits the
  site's address, so it has to be called that.

---

## 4. HTML: the content

### What HTML looks like

HTML is plain text with **tags** in angle brackets that label each piece of content. Most tags come in pairs, an
opening tag and a closing tag with a slash:

```html
<h1>Storm Gallery</h1>
<p>Four storms, four very different kinds of severe weather.</p>
```

- `<h1>` is the main heading. `<h2>` and `<h3>` are smaller sub-headings.
- `<p>` is a paragraph.

Extra information inside a tag is called an **attribute**. For example, `href="gallery.html"` tells a link where to
go.

### The basic shape of every page

Every page starts the same way:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Storm Gallery | Chasing the Sky</title>
  <link rel="stylesheet" href="css/styles.css?v=6">
  ...
</head>
<body>
  ... everything you see on the page ...
</body>
</html>
```

| Part | What it means |
|---|---|
| `<!DOCTYPE html>` | Tells the browser "this is a modern HTML5 page." This is the **DTD** the assignment mentions. |
| `<html lang="en">` | The page is in English, which helps screen readers pronounce it correctly. |
| `<head>` | Behind-the-scenes information you don't see on the page. |
| `<meta charset="utf-8">` | Lets the page show all characters correctly (©, –, ↗). |
| `<meta name="viewport" ...>` | Tells phones to show the page at phone size instead of a zoomed-out desktop view. Responsive design needs this. |
| `<title>` | The text on the browser tab. |
| `<link rel="stylesheet" ...>` | Connects the page to the CSS file that styles it. |
| `<body>` | Everything visible on the page. |

### Links: how the pages connect

**Internal links** go to your own pages. They're just the file name:

```html
<a href="gallery.html">Gallery</a>
```

Every page has the same menu at the top (Home, Gallery, Safety, Contact) and the same links again in the footer, so
you can get from any page to any other.

Some links jump to a specific spot on a page. `gallery.html#photo-hail` opens the Gallery and scrolls straight to the
hail photo. The part after `#` matches an `id` on the page.

**External links** go to other websites and start with `https://`:

```html
<a href="https://www.weather.gov/" target="_blank" rel="noopener">National Weather Service ↗</a>
```

- `target="_blank"` opens the link in a new tab.
- `rel="noopener"` is a standard security setting for links that open in a new tab.
- The **↗ arrow** shows visitors that a link opens a new tab. Screen readers also hear "(opens in a new tab)".

Your external links go to the National Weather Service, the Storm Prediction Center, Ready.gov, the SKYWARN spotter
program and the "Turn Around Don't Drown" flood safety page.

### Images

```html
<img src="images/hail-thumb.jpg" width="600" height="800" loading="lazy"
  alt="An open hand holds about ten small, round white hailstones above a wet porch...">
```

| Attribute | What it does |
|---|---|
| `src` | Where the image file is. |
| `width` / `height` | The image's size, so the page keeps its space while the photo loads and nothing jumps around. |
| `loading="lazy"` | Only download the photo when the visitor scrolls near it, which makes the page load faster. |
| `alt` | A written description of the photo for people who can't see it: blind visitors using a screen reader, or anyone whose image fails to load. **Every photo on the site has one.** |

### The tables (on the Safety page)

There are two tables: the **Enhanced Fujita (EF) tornado scale** and a **hail size chart**.

```html
<table>
  <caption>Enhanced Fujita scale ratings, estimated wind speeds and typical damage</caption>
  <thead>
    <tr>
      <th scope="col">Rating</th>
      <th scope="col">Wind speed (mph)</th>
      <th scope="col">Typical damage</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">EF0</th>
      <td>65–85</td>
      <td>Light damage: shingles and gutters torn off...</td>
    </tr>
    ...
```

| Tag | Meaning |
|---|---|
| `<table>` | Starts the table. |
| `<caption>` | A title describing the table. |
| `<thead>` / `<tbody>` | The heading row and the body rows. |
| `<tr>` | **T**able **r**ow. |
| `<th>` | A **h**eading cell. `scope="col"` means "heading for this column" and `scope="row"` means "heading for this row." Screen readers use these to read the table sensibly. |
| `<td>` | A normal **d**ata cell. |

### The form (on the Contact page)

A form collects information from visitors. Yours is a **storm report** form with these fields:

| Field | Type | Required? |
|---|---|---|
| Name | text box | Yes |
| Email | email box (phones show the @ keyboard) | Yes |
| Where did you see it? | text box | Yes |
| Date | date picker | No |
| Type of weather | drop-down menu (Hail, Damaging wind, Flooding...) | Yes |
| What did you see? | large text box, 500 characters max | Yes |
| Email me when new photos are added | checkbox | No |

Plus a **Send report** button and a **Clear form** button.

Each field has a **label**, the visible text naming it, connected to the box:

```html
<label for="name">Name *</label>
<input type="text" id="name" name="name" required>
```

The label's `for="name"` matches the box's `id="name"`. That connection means clicking the word "Name" puts the
cursor in the box, and screen readers announce "Name" when the box is selected.

> **Important to know:** the form **does not actually send anything anywhere.** Sending form data needs a program
> running on a web server to receive it, and this project doesn't have one. When the form is filled in correctly,
> JavaScript shows a "Thanks!" summary of what was typed, right on the page. That's normal for a class project, and it
> is the honest answer if anyone asks.

### "Semantic" tags: labels that describe the page's parts

The pages use tags that say what each area *is*, not just how it looks:

- `<header>` is the top bar, `<nav>` is the menu, `<main>` is the main content and `<footer>` is the bottom area.
- `<section>` is a section of content, and `<figure>` / `<figcaption>` are a photo and its caption.

These help screen readers and search engines understand the page, and they are part of good accessibility.

---

## 5. CSS: the look

All the styling lives in **one file**, `css/styles.css`, which every page shares. Change something there and it
changes on every page.

### How a CSS rule reads

```css
.btn {
  padding: 0.6rem 1.25rem;
  border: 2px solid var(--accent);
}
```

- `.btn` is the **selector**: *which* things to style. A dot means "everything with `class="btn"`," so this styles all
  the buttons.
- Inside the braces are **properties** and **values**: *how* to style them. Here that's the space inside the button
  and a 2-pixel solid border.

### Colors and font are set once, at the top

Near the top of `styles.css` there's a list of **variables**: named settings the rest of the file reuses.

```css
:root {
  --bg: #ffffff;          /* page background (white) */
  --text: #212529;        /* main text color (near-black) */
  --accent: #1d5c9e;      /* the blue used for links and buttons */
  --font: "Times New Roman", Times, serif;
  ...
}
```

- **To change the font for the whole site**, change the `--font` line.
- **To change the blue**, change `--accent`.

Color codes like `#1d5c9e` are hex codes, a standard way to write colors. Any "hex color picker" website shows what
they look like.

A second set of these values below that one makes the **dark theme**. Dark mode only switches on if a visitor
chooses it from the theme button.

### Layout

The layout uses **CSS Grid** and **Flexbox**, two built-in CSS tools for arranging things in rows and columns. For
example, the Gallery's photos sit in a grid, and the menu links sit in a row.

### Responsive design (media queries)

"Responsive" means the site rearranges itself to fit the screen: phone, tablet or desktop. It does this with
**media queries**, which are rules that only apply at certain screen widths:

```css
@media (min-width: 600px) {
  .gallery,
  .tip-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

In plain English: *"When the screen is at least 600 pixels wide, show the gallery photos and safety tips in two
columns."* On narrower screens they stack in one column.

The site's screen-size breakpoints:

| Screen width | What changes |
|---|---|
| **Under 576px** (phones) | Less spacing, slightly smaller text, buttons stretch full width, table cells get tighter. |
| **Under 900px** (phones and small tablets) | The menu collapses into a ☰ button. |
| **600px and up** (tablets) | Gallery, safety tips and form fields go to two columns. |
| **900px and up** (desktops) | Photo and text sit side by side, safety tips go to three columns, and the form gets a sidebar. |

There are also two special media queries:

- **Reduced motion:** if a visitor has "reduce motion" turned on in their device settings, the site turns off its
  small animations (such as the photo zoom on hover).
- **Print:** when printing, the menu bar and the theme button are hidden.

---

## 6. JavaScript: the behavior

There are two JavaScript files. They do four things:

1. **Light/dark theme switcher** (`js/theme.js`)
   The square button in the bottom-right corner opens a menu with **Light, Dark and Auto**. Auto follows the
   visitor's computer setting. The site starts in **Light** (white). The choice is remembered with the browser's
   built-in storage (`localStorage`), so it stays the same on every page and on the next visit. This file is loaded at
   the top of each page so the right colors appear immediately instead of flashing.

2. **Phone menu button** (`js/main.js`)
   On small screens, tapping ☰ shows or hides the menu. It tells screen readers whether the menu is open or closed
   (`aria-expanded`). The ☰ button only appears when JavaScript is working. Without JavaScript, the menu links simply
   show normally, so the site never becomes unusable.

3. **Photo enlarger, or "lightbox"** (`js/main.js`, Gallery page)
   Clicking a photo opens a large version over the page. It closes with the × button, the **Esc** key, or by
   clicking the dark area around it. The gallery shows small "thumbnail" photos; the large version is only
   downloaded when someone clicks.

4. **Form checking** (`js/main.js`, Contact page)
   When **Send report** is clicked, JavaScript checks every field:
   - Required fields can't be empty.
   - The email has to look like a real email address (`name@example.com`).
   - The date can't be in the future.
   - The description needs at least 20 characters.

   If something's wrong, a red message appears under that field, and the cursor jumps to the first problem. A live
   counter under the description box shows "35 of 500 characters" as you type. When everything is valid, it shows a
   "Thanks, [name]!" summary and clears the form.

All the JavaScript was written for this site, and it has comments in plain English explaining each part.

---

## 7. The photos

Your original iPhone photos were very large: about **6.7 MB** total, and up to 4032 × 3024 pixels each. That's far
too big for a website and would make pages slow. So each photo was:

- **Resized** into two versions: a large one (1200px) for the main photo and the enlarged view, and a small
  "thumbnail" (600px) for the gallery grid and cards. The whole `images` folder is now about **0.5 MB**.
- **Compressed** as a JPEG at a quality that still looks sharp.
- **Cleaned of hidden data.** Phone photos store extra information, called metadata, which can include the GPS
  location where they were taken. That was removed, so the website doesn't reveal where you were.
- **Renamed** to describe what's in them (`hail.jpg` instead of `IMG_5937.jpeg`).

The untouched originals are in the `originals/` folder as a backup. **Don't upload that folder.** The site doesn't
use it, it's large, and the files still contain their metadata.

---

## 8. Accessibility (the "universal design" requirement)

Accessibility means the site works for everyone, including people who are blind, use only a keyboard, have low
vision, or are on a phone. Here's what the site does and how to explain it:

| Feature | Why it matters |
|---|---|
| **Alt text on every photo** | Screen readers read the description out loud. |
| **"Skip to main content" link** | Press **Tab** once on any page and it appears in the top-left. Keyboard users can jump past the menu. |
| **Visible focus outline** | When you move through the page with the Tab key, a clear blue outline shows where you are. |
| **Everything works with a keyboard** | The menu, buttons, photo enlarger, theme switcher and form can all be used without a mouse. |
| **Form labels and error messages linked to fields** | Screen readers announce each field's name, and read the error when one appears. |
| **Strong color contrast** | Dark text on a light background is easy to read, including for people with low vision. |
| **Real headings in order** | Screen reader users can jump from heading to heading, like a table of contents. |
| **Table headings marked up** | Screen readers announce which column and row each number belongs to. |
| **Language set to English** | Screen readers use the right pronunciation. |
| **Respects "reduce motion"** | Animations turn off for people who get dizzy from motion. |
| **New-tab links say so** | The ↗ arrow, plus hidden text for screen readers. |
| **Works on any screen size** | Phones, tablets and desktops all get a layout that fits. |

---

## 9. How each assignment requirement is met

| Requirement | Where it is | What to point to |
|---|---|---|
| Well-formed HTML5 with a DTD, validates with 5 or fewer errors | All 4 pages | `<!DOCTYPE html>` at the top. **All four pages pass the W3C validator with 0 errors** (see section 10). |
| At least 3 linked HTML pages | 4 pages | The menu on every page links Home, Gallery, Safety and Contact. |
| Homepage named index.html | `index.html` | |
| No spaces in file names, lowercase | Every file | e.g. `gallery.html`, `storm-highway.jpg` |
| At least 2 external links | Home, Safety and footer | weather.gov, spc.noaa.gov, ready.gov, the SKYWARN and flood safety pages |
| At least 2 images, sized for fast download, relevant | Home and Gallery | Four storm photos, compressed from 6.7 MB to about 0.5 MB, with alt text |
| At least 1 table | Safety page | Two: the EF tornado scale and the hail size chart |
| At least 1 form | Contact page | The storm report form |
| Functional JavaScript | `js/` folder | Form checking, photo enlarger, theme switcher, phone menu |
| CSS for design and layout | `css/styles.css` | One shared stylesheet, written by hand, no framework |
| Free of typos, clear content | All pages | Read it through once yourself as well |
| Accessible / universal design | Everywhere | See section 8 |
| Professional, clean design | Everywhere | Consistent layout, one font, one accent color, plenty of white space |
| Logical file structure, easy navigation, working links | Folder layout and menu | See section 3 |
| Responsive design (media queries) | `css/styles.css`, section 13 | See section 5. Make the browser window narrow to demonstrate. |
| Uploaded to a web server | Still to do | See section 11 |

---

## 10. Checking the code with the validator

The assignment says to use the **W3C Markup Validation Service**. To check a page yourself:

1. Go to **https://validator.w3.org**.
2. Click the **Validate by File Upload** tab.
3. Choose one of your `.html` files and click **Check**.
4. Repeat for each page.

All four pages currently show **no errors and no warnings**. If you edit a page later, run it through again to make
sure nothing broke.

Once the site is uploaded, you can also use **Validate by URI** and paste the page's web address.

---

## 11. Uploading the site to a web server

"Uploading to a web server" means copying your files to a computer that's always online, so anyone can visit the
site by its web address.

**What to upload:** `index.html`, `gallery.html`, `safety.html`, `contact.html`, and the `css`, `js` and `images`
folders. Keep the folders exactly as they are, because the pages expect to find `css/styles.css`,
`images/hail.jpg` and so on in those places.

**What not to upload:** the `originals` folder. `GUIDE.md` is optional; it does no harm but isn't part of the site.

**If your school gives you server space:** your instructor will give you a login and a program to use (often an FTP
program such as FileZilla). Copy the files into the folder they tell you, often called `public_html` or `www`.

**If you use GitHub Pages** (free, and what the template site uses):

1. Make a free account at github.com.
2. Create a new **public** repository named exactly `yourusername.github.io`, using your own username.
3. Click **Add file → Upload files**, drag in the files and folders listed above, and click **Commit changes**.
4. After a minute or two, the site is live at `https://yourusername.github.io`.
   If it doesn't appear, check **Settings → Pages** and make sure it is publishing from the **main** branch.

---

## 12. Making simple changes yourself

You can edit any of these files in a plain text editor (TextEdit in plain-text mode, Notepad, or the free
Visual Studio Code). Save, then refresh the page in your browser to see the change.

| To change... | Open | Look for |
|---|---|---|
| Words on a page | that page's `.html` file | The sentence itself. Change only the words between the tags, not the tags. |
| The copyright line | every `.html` file, near the bottom | `Copyright &copy; 2026 Chasing the Sky` (`&copy;` shows as ©) |
| The font for the whole site | `css/styles.css` | the `--font:` line near the top |
| The blue color | `css/styles.css` | the `--accent:` line near the top |
| A photo | the `images` folder | Replace the file but **keep the same file name**, or update every `src="..."` that uses it. Update its `alt` text to describe the new photo. |

**Tip: the browser sometimes shows an old version after you edit.** Browsers save copies of files to load pages
faster. If a change doesn't show up, press **Cmd + Shift + R** on a Mac, or **Ctrl + Shift + R** on Windows, to
force a fresh load. That's also why the stylesheet link ends in `?v=6`: changing that number forces every visitor's
browser to download the new styles. Bump it to `?v=7` on all four pages if you change the CSS before uploading.

---

## 13. Before you hand it in: check these

- [ ] **Read every page.** The text is written in first person ("these are the storms I have seen up close"). Make
      sure it's true for you, and change anything that isn't.
- [ ] **Decide on the name in the footer.** It currently says "Copyright © 2026 Chasing the Sky." Put your own name
      there if your instructor expects it.
- [ ] The form's location box shows "for example Wichita, Kansas" as a sample. It's only an example and can be left
      as is or changed.
- [ ] Click every link once to make sure it works.
- [ ] Run each page through the validator (section 10).
- [ ] Upload (section 11) and test the live site, including on your phone.

---

## 14. Questions you might be asked, and how to answer

**"You used a template. What did you change?"**
The template is a Bootstrap example, Bootstrap being a ready-made styling library. I kept its layout: the top menu,
hero image and title, divider bars, image-and-text rows, cards, dark band and footer. But I didn't use Bootstrap
itself. I wrote my own stylesheet, so all the CSS and media queries are mine, and I split the single long page into
four separate pages.

**"How is it responsive?"**
Media queries in the CSS change the layout at different screen widths. Below 900 pixels the menu collapses into a
button, and on small screens the photos and boxes stack in a single column. The viewport `meta` tag makes phones
display the page at the right size.

**"What does your JavaScript do?"**
It checks the contact form before it's sent and shows error messages, counts characters, enlarges gallery photos
when clicked, switches between light and dark themes and remembers the choice, and opens and closes the menu on
phones.

**"Where does the form data go?"**
Nowhere. There's no server program to receive it. The JavaScript checks the entries and shows a summary on the page.
On a real site, the form's `action` would point to a server script that saves or emails the data.

**"How did you make the images load fast?"**
I resized them from about 4000 pixels wide to 1200 and 600, compressed them, and made the gallery use small
thumbnails until someone clicks. The images went from 6.7 MB to about 0.5 MB in total. They also use lazy loading, so
photos further down the page only download when you scroll to them.

**"How is the site accessible?"**
Alt text on every image, a skip link, full keyboard support with a visible focus outline, labeled form fields with
spoken error messages, proper table headings, strong color contrast, and it respects the reduce-motion setting.

**"Why are there two versions of each photo?"**
The small one (`-thumb`) is used where the photo shows small, so the page downloads less. The large one is only used
for the main home photo and when a gallery photo is enlarged.

**"Did it validate?"**
Yes. All four pages have zero errors in the W3C validator.

---

## 15. Glossary

| Term | Plain meaning |
|---|---|
| **HTML** | The language that holds a page's content and structure. |
| **CSS** | The language that controls how the page looks. |
| **JavaScript (JS)** | The language that makes the page interactive. |
| **Tag** | A label in angle brackets, like `<p>`, that marks a piece of content. |
| **Element** | A tag plus what's inside it, e.g. `<p>Hello</p>`. |
| **Attribute** | Extra settings inside a tag, e.g. `href="gallery.html"` or `alt="..."`. |
| **class / id** | Names given to elements so CSS and JavaScript can find them. A class can be reused many times; an id is used only once per page. |
| **Selector** | The part of a CSS rule that says what to style, e.g. `.btn`. |
| **Property / value** | The setting and its amount in CSS, e.g. `color: blue`. |
| **DOCTYPE / DTD** | The first line of the page, declaring it as HTML5. |
| **Internal link** | A link to another page on your own site. |
| **External link** | A link to someone else's website. |
| **Alt text** | A written description of an image for people who can't see it. |
| **Responsive design** | A site that rearranges itself to fit any screen size. |
| **Media query** | A CSS rule that only applies at certain screen sizes. |
| **Breakpoint** | The screen width where the layout changes, e.g. 900px. |
| **Viewport** | The visible area of the browser window. |
| **Thumbnail** | A small version of a photo. |
| **Lightbox** | The pop-up that shows a photo larger over the page. |
| **Validator** | A tool that checks your code for mistakes. |
| **Web server** | An always-on computer that sends your website to visitors. |
| **Cache** | Copies of files your browser saves to load pages faster, and why you sometimes see an old version. |
| **localStorage** | A small storage space in the browser, used here to remember the light/dark choice. |
| **Accessibility** | Making a site usable by everyone, including people with disabilities. |
| **Template** | An existing site used as a starting point for the layout. |
