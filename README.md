# Minimalist Grey & Cream Portfolio

A clean, high-contrast, editorial portfolio website with a warm grey and cream aesthetic, subtle artistic animations, and zero framework bloat.

The entire website is dynamically driven by **`content.yaml`**.

---

## ✨ Features

- **YAML-Driven Content**: Update your bio, experience, projects, metrics, publications, and links by editing just `content.yaml`. No HTML or JavaScript edits required.
- **Grey & Cream Aesthetic**: Editorial typography pairing (`Newsreader` serif + `Inter` sans + `JetBrains Mono`), warm alabaster backgrounds, delicate stone borders, and subtle filmic grain.
- **Subtle Artistic Motion**: Ambient background light drifting, smooth staggered section reveals on scroll, interactive card elevations, live Bangalore/IST clock badge, and email copy micro-interactions with toast feedback.
- **Zero Heavy Dependencies**: Pure Vanilla HTML5, CSS3, and JavaScript with a lightweight bundled YAML parser (`js-yaml.min.js`). No `node_modules` or npm build step required.
- **Fast & Responsive**: Hand-crafted CSS optimized for mobile, tablet, and widescreen displays.

---

## 🚀 Quick Start (Local Preview)

To run and preview your portfolio locally:

```bash
# Start a local preview server
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

> **Tip**: Whenever you make changes to `content.yaml`, simply refresh your browser window to see your updates immediately.

---

## 📝 How to Customize Content

Open `content.yaml` in any text editor. The file is cleanly organized into the following sections:

| Section | Description |
| :--- | :--- |
| `personal` | Name, title, location, email, phone, status badge, avatar image, and resume PDF file path. |
| `about` | Lead ethos sentence and background narrative paragraphs. |
| `metrics` | 4 quantifiable career & academic highlight callouts on the hero strip. |
| `socials` | Links to GitHub, LinkedIn, Twitter/X, Google Scholar, IEEE Xplore, etc. |
| `experience` | Career history (company, team, role, dates, location, bullet highlights, and tech tags). |
| `projects` | Featured builds and open source work (title, tagline, badge, description, tags, link). |
| `publications` | Research papers (title, authors, conference venue, year, abstract, link). |
| `achievements` | Honors, awards, exam percentiles, and competitions. |
| `education` | University, degree, CGPA, graduation period, and coursework. |
| `skills` | Grouped technical skills and domain proficiencies. |
| `meta` | Page title, SEO description, and footer credits. |

---

## 🌐 Free 1-Click Deployment

Because this is a pure static site, you can host it anywhere for free:

### 1. GitHub Pages
1. Push this repository to GitHub.
2. In your repo settings, go to **Settings** > **Pages**.
3. Under **Branch**, select `main` and root `/`, then click **Save**.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

### 2. Vercel / Netlify / Cloudflare Pages
- Simply connect your GitHub repository to Vercel, Netlify, or Cloudflare Pages.
- Leave build command blank / default (output directory: root `.`).
- Deploys automatically in seconds.

---

## 📁 Project Structure

```
├── content.yaml          # Single source of truth for all website content
├── index.html            # Semantic HTML skeleton & SEO metadata
├── styles.css            # Grey & cream styling, typography & animations
├── js/
│   ├── app.js            # Dynamic YAML rendering & micro-interactions
│   └── js-yaml.min.js    # Bundled standalone YAML parser
├── pranav_resume_1.pdf   # Resume PDF linked on the website
├── IMG_6638.JPG.jpeg     # Portrait image
└── README.md             # Project documentation
```
