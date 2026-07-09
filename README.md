# 🌦️ WeatherSphere Pro

An industry-level, highly responsive web application built with **HTML5, CSS3, and JavaScript (ES6+)**. WeatherSphere Pro combines real-time global weather radar data with smart personal productivity tools, delivering a premium, glassmorphic dashboard experience.

---

## ✨ Features

### 🌍 Precision Live Weather & Geolocation
- **Global City Search**: Powered by Open-Meteo Geocoding API (`api.open-meteo.com`) to instantly find and display high-precision weather for any city or region across the globe without API keys.
- **📍 GPS Current Location**: One-click geolocation (`navigator.geolocation`) automatically retrieves coordinates and updates live conditions for where you stand.
- **Offline & Fallback Ready**: Built-in intelligent offline fallbacks ensure the app responds immediately even when network connectivity is disrupted.

### 📊 Comprehensive 24-Hour & 7-Day Extended Forecasts
- **Current Weather Breakdown**: Displays actual temperature, "Feels Like" index, Daily High/Low ranges, UV Index (`Max`), Air Quality Index (`AQI`), Sunrise/Sunset timestamps, Wind Speed (`km/h` or `mph`), Humidity (`%`), Visibility (`km` or `mi`), and Barometric Pressure (`hPa`).
- **24-Hour Forecast Strip**: Horizontally scrollable timeline detailing hourly temperatures and atmospheric conditions.
- **7-Day Daily Outlook**: Clean comparative grid featuring high/low visual range bars and WMO condition indicators.

### 🎨 Premium Aesthetics & Customization
- **🌗 Dark & Light Theme Toggle**: Seamless switch between crisp Glassmorphic Dark Mode and vibrant Ocean Light Mode, persisted in `localStorage`.
- **🌡️ Unit Toggling (`°C` / `°F`)**: Instant math-converted unit switching (`°C / km/h / km` vs `°F / mph / mi`) across all live readings and forecast timelines.
- **⭐ Favorite Cities & Recent Searches**: Star your favorite locations or click recent search chips for one-click access, stored locally in browser privacy.
- **🔔 Interactive Toast Notifications**: Elegant slide-in alerts providing instant visual feedback for all user interactions.

### 📅 Smart Productivity Dashboard
- **Planning Checklist (Tasks)**:
  - **Priority Badges**: Tag tasks as `🔴 High`, `🟡 Med`, or `🟢 Low` priority.
  - **Status Filtering**: Filter checklists by `All`, `Active`, or `Done`.
  - **✨ Weather-Based Suggestions**: AI-inspired rule generator that recommends tailored activities depending on whether it's raining, sunny, hot, cold, or snowing outside.
- **Schedule (Calendar & Events)**:
  - Interactive monthly calendar with today/active day indicators.
  - Add time-tagged events (`10:00 AM - Outdoor Run`) with full deletion (`×`) and editing support.
  - Visual dot markers on dates that contain scheduled events.

---

## 🛠️ Technology Stack

- **Core**: HTML5 Semantic Markup, Vanilla JavaScript (ES6+ with Async/Await, Fetch API, Geolocation API, Web Storage API).
- **Styling**: Modern Vanilla CSS3 with CSS Variables (`data-theme`), Glassmorphic Backdrop Filters (`backdrop-filter: blur`), CSS Grid/Flexbox, and Micro-animations.
- **API Engine**: [Open-Meteo Weather & Geocoding API](https://open-meteo.com/) (100% Free, Zero API Keys, No Rate Limits for Client Apps).
- **Icons**: FontAwesome 6 + Curated Local PNG Assets (`assets/icon/*.png`).

---

## 🚀 Getting Started & Local Setup

Because WeatherSphere Pro is built using pure web technologies and open APIs without API key requirements, running it locally is effortless:

1. **Clone or Download the Repository**:
   ```bash
   git clone https://github.com/yourusername/weather-app.git
   cd weather-app
   ```
2. **Open directly in Browser**:
   Double-click `index.html` or open it with your favorite web browser (Chrome, Edge, Firefox, Safari).
3. **Optional (Live Server)**:
   For the best experience when testing geolocation permissions or live reloads, serve the folder using VS Code Live Server (`npx serve .` or Python `python -m http.server 8000`).

---

## 📦 Publishing to GitHub Pages / Vercel

WeatherSphere Pro is **100% production-ready** and optimized for static hosting:

- **GitHub Pages**:
  1. Push your code to a GitHub repository (`main` or `master` branch).
  2. Go to **Repository Settings** > **Pages**.
  3. Under **Branch**, select `main` (or `master`) and `/ (root)`, then click **Save**.
  4. Your app will be live globally within 2 minutes!

- **Vercel / Netlify**:
  Simply import your GitHub repository into Vercel or Netlify. No build command (`build`) or environment variables (`.env`) needed—deploy instantly.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Made with ❤️ by Prakhar Rai
