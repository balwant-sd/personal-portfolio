# 🚀 Personal Portfolio

Personal portfolio of **Balwant Singh**, Senior Software Engineer, Forward Deployed Engineer, Team Lead and Project Manager based in Jaipur, India. Built with React and featuring smooth animations, responsive design, and a sleek dark theme.

Forked from [metal-oopa/personal-portfolio](https://github.com/metal-oopa/personal-portfolio).

## ✨ Features
- **Interactive UI** with smooth animations and transitions
- **Responsive Design** optimized for all devices
- **Multiple Sections**: Home, About, Experience, Projects, Skills
- **Scroll navigation** with sections sliding over each other
- **Let's talk** button for WhatsApp or email
- **Modern Glassmorphism** design with blur effects
- **3D Flip Cards** for project showcases
- **Timeline Layout** for work experience
- **Sound Integration** with ambient background music

## 🛠️ Tech Stack
- **Frontend**: React 18, React Router 7, SCSS, FontAwesome
- **Build**: Vite
- **Animations**: CSS3 Transforms, Keyframes
- **Deployment**: Hostinger (static files)
- **Design**: Glassmorphism, Dark Theme

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/balwant-sd/personal-portfolio.git

# Navigate to project directory
cd personal-portfolio

# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm start

# Production build into build/, and a local preview of it
npm run build
npm run preview

# Lint
npm run lint
```

---

## 🌍 Deploying

The link-preview tags in `index.html` (`og:url`, `og:image`, `twitter:image`) use the live domain as absolute URLs, which LinkedIn, WhatsApp and X need. Update them if the domain changes.

On Apache or LiteSpeed hosts (such as Hostinger), `public/.htaccess` sends every route to `index.html` so direct links like `/projects` work. Upload the whole `build` folder, including that hidden file.
