# 🚗 CataloGO - Dynamic Vehicle Catalog

A single-page catalog application built with **React** and **Tailwind CSS** using **Vite**. The project demonstrates core modern React fundamentals, including reusable UI components, dynamic state management, controlled forms, conditional rendering, and asynchronous API data fetching simulations.

---

## ✨ Features

- **Component-Driven Architecture:** Modular components (`ProdutoCard`, `SideMenu`, `FormVenda`, `Header`, `Footer`) designed for high reusability[cite: 1, 2, 4, 5, 9].
- **Simulated Asynchronous API:** Handles realistic network latency simulation using the `useEffect` hook, `setTimeout`, and controlled loading state indicators.
- **Dynamic Filtering:** Categorized listing supporting real-time filter switching (Cars, Motorcycles, Pick-ups, or All) with immediate visual feedback[cite: 3, 6, 7].
- **Controlled Form Management:** Interactive modal form to register new vehicles with client-side input binding, field validation, and real-time catalog state updates[cite: 5, 10].
- **Responsive Layout & Smooth Scroll:** Styled with Tailwind CSS, supporting mobile-friendly layouts, drawer navigation, and animated interactive elements[cite: 1, 4, 7].

---

## 🛠️ Tech Stack

- **Framework:** React
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons & Assets:** Custom asset management via Vite asset pipeline

---

## 📁 Project Structure

```text
src/
├── assets/                  # Static assets and icons
├── components/              # Modular UI components
│   ├── FormVenda.jsx        # Controlled vehicle submission modal
│   ├── Header.jsx           # Sticky navigation header
│   ├── ProdutoCard.jsx      # Reusable vehicle card component
│   ├── SelecionarCategoria.jsx # Category selector cards
│   └── SideMenu.jsx         # Responsive slide-over navigation drawer
├── data/
│   └── mockVeiculos.js      # Mocked catalog dataset
├── pages/                   # Page sections for SPA navigation
│   ├── Footer.jsx
│   ├── Home.jsx             # Main vehicle catalog grid with loading states
│   └── Sobre.jsx            # About section with action triggers
├── App.css                  # Global styles & scroll behavior
├── App.jsx                  # Main application orchestrator & state manager
└── main.jsx                 # Application entry point

🚀 Getting Started
Prerequisites
Ensure you have Node.js (version 18+ recommended) and npm installed on your system.

Installation
Clone the repository:

Bash
git clone /VictorTeoCunha/catalogo-produtos-react
Navigate into the project root:

Bash
cd YOUR-REPOSITORY-NAME
Install project dependencies:

Bash
npm install
Start the Vite local development server:

Bash
npm run dev
Open your browser and navigate to:

Plaintext
http://localhost:5173

📋 Available Scripts
npm run dev — Launches the local development server with Hot Module Replacement (HMR).

npm run build — Compiles and optimizes assets for production deployment.

npm run preview — Locally previews the generated production build.

📄 License
This project was developed for educational purposes as part of front-end development coursework.