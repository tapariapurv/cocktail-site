# 🍸 Velvet Pour — GSAP Cocktail Landing Page

A visually rich, animation-heavy landing page for a fictional cocktail brand, **Velvet Pour**. Built to practice and showcase advanced [GSAP](https://gsap.com/) scroll animations, `SplitText` effects, and responsive layout work in React.

![Velvet Pour thumbnail](public/readme/thumbnail.png)

> **Note:** This is a personal coding demo, not a real product or business. It was built by **Purv Taparia** to practice front-end animation techniques. See more of my work at **[tapariapurv.github.io](https://tapariapurv.github.io)**.

## ✨ Features

- **Hero section** with scroll-driven video and text reveal animations
- **Cocktails showcase** listing popular cocktails and mocktails
- **GSAP `ScrollTrigger`** powered section transitions
- **GSAP `SplitText`** for character/word-level text animations
- Fully responsive layout styled with **Tailwind CSS v4**
- A dismissible on-load banner noting this is a portfolio/demo project

## 🛠️ Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [GSAP](https://gsap.com/) with `@gsap/react`, `ScrollTrigger`, and `SplitText`
- [Tailwind CSS v4](https://tailwindcss.com/)
- [react-responsive](https://github.com/yocontra/react-responsive) for breakpoint-aware logic

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Installation

```bash
git clone <this-repo-url>
cd "Mojito Website"
npm install
```

### Development

```bash
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
├── constants/          # Static content (nav links, cocktail lists, etc.)
├── public/
│   ├── fonts/           # Custom fonts (Modern Negra)
│   ├── images/          # Site imagery
│   ├── videos/          # Hero background video
│   └── readme/          # Assets used in this README
├── src/
│   ├── components/      # Navbar, Hero, Cocktails, DemoNotice
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        # Tailwind + custom theme/utilities
└── index.html
```

## 🎓 Credits

Built while following a [JavaScript Mastery](https://www.jsmastery.pro/) GSAP course, extended with personal customizations.

## 👤 Author

**Purv Taparia**
Portfolio: [tapariapurv.github.io](https://tapariapurv.github.io)
