# AbhilashWorld Portfolio

A modern, fast, PWA-ready portfolio website built with **Next.js 14** (App Router), TypeScript, and CSS Modules.

## 🚀 Features

- **PWA** — Installable on desktop and mobile as a web app
- **JSON-driven** — Edit `src/data/portfolio.json` to update all content
- **Dark/Light mode** — System preference + manual toggle
- **Animated** — Framer Motion scroll animations, typing effect, floating cards
- **Static export** — Deployable to GitHub Pages with one push
- **Responsive** — Mobile-first, works on all screen sizes

## 📝 Updating Your Content

All portfolio data lives in one file:

```
src/data/portfolio.json
```

### Adding a New Project

Open `portfolio.json` and add an entry to the `projects` array:

```json
{
  "id": 7,
  "title": "My New Project",
  "type": "Web App",
  "category": "web",
  "image": "/assets/img/my-project.png",
  "url": "https://myproject.com",
  "description": "Brief description of what this project does.",
  "tech": ["React", "Node.js", "MongoDB"],
  "featured": true
}
```

### Adding Work Experience

Add a new company or role to the `experience` array in `portfolio.json`.

### Updating Skills

Modify the `skills` array. Each category has `items` with `name`, `level`, and `percent`.

## 🛠 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build static export
npm run build
```

## 🌐 GitHub Pages Deployment

### First-time setup:
1. Push this `portfolio-app/` folder contents to a GitHub repository
2. Go to **Settings → Pages → Source → GitHub Actions**
3. Any push to `main` branch will automatically deploy your site

### If deploying to `username.github.io/repo-name` (not root):
Edit `next.config.js` and uncomment:
```js
basePath: '/your-repo-name',
```

## 📧 Contact Form Setup (EmailJS)

To enable the contact form to actually send emails:

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Create a service and email template
3. In `src/components/Contact/Contact.tsx`, uncomment the EmailJS code and replace:
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID`  
   - `YOUR_PUBLIC_KEY`

## 📁 Project Structure

```
portfolio-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with metadata
│   │   ├── page.tsx           # Main page (assembles all sections)
│   │   └── globals.css        # Design system CSS
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   ├── Experience/
│   │   ├── Services/
│   │   ├── Projects/
│   │   ├── Education/
│   │   ├── Contact/
│   │   └── Footer/
│   └── data/
│       └── portfolio.json     ← Edit this to update your content
├── public/
│   ├── assets/                # Images, PDFs, favicons
│   └── manifest.json          # PWA manifest
└── .github/
    └── workflows/
        └── deploy.yml         # GitHub Actions auto-deploy
```

---

Built with ❤ by **Abhilash Mahamuni**
