# 🎓 Shuvro's Math Club

Welcome to **Shuvro's Math Club**, a modern, interactive web application featuring educational mathematical courses and top-tier study notes. Designed with React, TypeScript, Vite, and Tailwind CSS, this repository is ready to run and easy to deploy!

---

## ✨ Features

- **🎓 Interactive Learning Catalog**: Seamlessly browse premium math courses (Algebra, Calculus, Geometry, Statistics, etc.) and downloadable study notes.
- **🛒 Dynamic Shopping Cart**: Full support for adding/removing items, live subtotal computation, checkout mockup, and state validation (guards against double additions).
- **🔒 Dual Role Authentication**:
  - **Student View**: Complete catalog browsing, full dynamic filtering, shopping cart access, and mockup checkouts.
  - **Admin Panel**: Add or delete courses and notes instantly, manage catalog stock, view real-time statistics, and log out securely.
- **⚡ Advanced Category Filtering**: Real-time filtering system for both courses and study notes dynamically updating lists based on topics.
- **✨ Premium UI/UX Design**: Uses a beautiful, modern Inter font, premium gradients, card layouts, clean tabular listings, and icons by **Lucide React**.

---

## 🔑 Demo Credentials

To check out the administrative dashboard, use the credentials below. Any other inputs will grant student-level access!

| Role | Username / Email | Password |
| :--- | :--- | :--- |
| **Administrator** | `mdmahdimubasshir@gmail.com` | `mahdi2774` |
| **Student** | *Any email address* | *Any password* |

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (v18)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v3) + [PostCSS](https://postcss.org/) + [Autoprefixer](https://github.com/postcss/autoprefixer)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

Follow these instructions to run the project locally on your machine.

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18 or higher recommended) and `npm` installed.

### 2. Clone and Setup

```bash
# Clone this repository (replace with your GitHub URL)
git clone https://github.com/your-username/shuvros-math-club.git

# Navigate into the project folder
cd shuvros-math-club

# Install the dependencies
npm install
```

### 3. Running in Development

To spin up a local development server with hot-reloading:

```bash
npm run dev
```

The app will be active at [http://localhost:5173](http://localhost:5173).

### 4. Production Build

To bundle the application for production hosting (compiles TypeScript and minifies the assets with Vite):

```bash
npm run build
```

This will output the static files in the `/dist` directory, which is ready to be hosted on Vercel, Netlify, GitHub Pages, or AWS S3.

---

## 📂 Project Structure

```text
shuvros-math-club/
├── src/
│   ├── App.tsx          # Main application file & components (MathClubWebsite)
│   ├── index.css        # Global CSS loading Tailwind directives
│   └── main.tsx         # React app entrypoint
├── index.html           # HTML template container
├── package.json         # Scripts, dependencies, and configuration
├── postcss.config.js    # PostCSS processor setup
├── tailwind.config.js   # Custom styling configurations and extensions
├── tsconfig.json        # TypeScript configuration settings
└── README.md            # Project documentation and guide
```

---

## 🌟 Code Quality Enhancements Made

1. **Fixed JSX & Symbol Entities**: Repaired all formatting artifacts such as `&amp;gt;` (to `>`), `&amp;amp;` (to `&&`), and markdown brackets in state values.
2. **Fixed Key Warnings**: Cart items now utilize `${item.type}-${item.id}` as keys to avoid conflicts when courses and notes share the same numerical ID.
3. **Robust ID Generation**: Improved ID assignments in the administrator panel by dynamically finding the maximum ID and incrementing, ensuring no conflicts when deleting and re-creating items.
4. **Functional Category Filters**: Bound the category filter dropdowns to component states to filter both lists dynamically on the student view.
5. **Modernized UI**: Elevated the look with a modern Inter typeface, card shadows, rounded corners, responsive header, and crisp SVG iconography.

---

*Made with 💖 for Shuvro's Math Club.*
