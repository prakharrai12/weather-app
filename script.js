// DOM Elements
const landingPage = document.getElementById("landingPage");
const dashboard = document.getElementById("dashboard");
const startBtn = document.getElementById("startBtn");
const hero = document.querySelector(".hero");
const floatingOrbs = document.querySelectorAll(".background-orb");

// Header Elements
const unitToggle = document.getElementById("unitToggle");
const unitLabel = document.getElementById("unitLabel");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const toastContainer = document.getElementById("toastContainer");

// Weather Search & Display Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const chipsContainer = document.getElementById("chipsContainer");
const favoriteBtn = document.getElementById("favoriteBtn");
const favoriteIcon = document.getElementById("favoriteIcon");
const skeletonOverlay = document.getElementById("skeletonOverlay");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const feelsLikeVal = document.getElementById("feelsLikeVal");
const tempHigh = document.getElementById("tempHigh");
const tempLow = document.getElementById("tempLow");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const uvIndex = document.getElementById("uvIndex");
const sunTimes = document.getElementById("sunTimes");
const weatherIcon = document.getElementById("weatherIcon");
const weatherCard = document.querySelector(".weather-card");
const weatherMood = document.getElementById("weatherMood");
const moodText = document.getElementById("moodText");
const liveTime = document.getElementById("liveTime");
const aqiBadge = document.getElementById("aqiBadge");

// Forecast Containers
const hourlyScroll = document.getElementById("hourlyScroll");
const dailyGrid = document.getElementById("dailyGrid");

// Task Elements
const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");
const suggestTaskBtn = document.getElementById("suggestTaskBtn");

// Calendar Elements
const calendarTitle = document.getElementById("calendarTitle");
const calendarGrid = document.getElementById("calendarGrid");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const eventInput = document.getElementById("eventInput");
const eventTimeInput = document.getElementById("eventTimeInput");
const addEventBtn = document.getElementById("addEventBtn");
const eventList = document.getElementById("eventList");
const selectedDateLabel = document.getElementById("selectedDateLabel");

// App State & Storage
let currentDate = new Date();
let selectedDate = new Date();
let currentUnit = localStorage.getItem("weatherSphereUnit") || "C";
let currentTheme = localStorage.getItem("weatherSphereTheme") || "dark";
let currentTaskFilter = "all";
let currentCityName = "Delhi, IN";
let currentWeatherData = null;
let currentAqiData = null;

let tasks = JSON.parse(localStorage.getItem("weatherSphereTasks") || "[]");
let events = JSON.parse(localStorage.getItem("weatherSphereEvents") || "{}");
let favorites = JSON.parse(localStorage.getItem("weatherSphereFavorites") || '["Delhi", "Tokyo", "New York"]');
let recentSearches = JSON.parse(localStorage.getItem("weatherSphereRecents") || '["London", "Amsterdam"]');

// ==========================================
// DYNAMIC WEATHER PARTICLE ENGINE (CANVAS)
// ==========================================
class WeatherCanvasEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
        this.particles = [];
        this.condition = "sunny"; // rain, snow, storm, fog, sunny, night
        this.lightningFlash = 0;
        this.frame = 0;

        if (this.canvas) {
            this.resize();
            window.addEventListener("resize", () => this.resize());
            this.animate();
        }
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.initParticles();
    }

    setCondition(cond) {
        if (this.condition !== cond) {
            this.condition = cond;
            this.initParticles();
        }
    }

    initParticles() {
        if (!this.canvas) return;
        this.particles = [];
        const w = this.canvas.width;
        const h = this.canvas.height;

        if (this.condition === "rain" || this.condition === "storm") {
            const count = this.condition === "storm" ? 160 : 110;
            for (let i = 0; i < count; i++) {
                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    speedY: Math.random() * 8 + 12,
                    speedX: Math.random() * 2 + 1,
                    length: Math.random() * 15 + 15,
                    alpha: Math.random() * 0.4 + 0.3
                });
            }
        } else if (this.condition === "snow") {
            for (let i = 0; i < 90; i++) {
                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    radius: Math.random() * 2.5 + 1.5,
                    speedY: Math.random() * 1.8 + 0.8,
                    speedX: (Math.random() - 0.5) * 1.2,
                    angle: Math.random() * Math.PI * 2,
                    angleSpeed: Math.random() * 0.03 + 0.01,
                    alpha: Math.random() * 0.5 + 0.4
                });
            }
        } else if (this.condition === "fog") {
            for (let i = 0; i < 10; i++) {
                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    radius: Math.random() * 180 + 140,
                    speedX: Math.random() * 0.4 + 0.15,
                    alpha: Math.random() * 0.07 + 0.03
                });
            }
        } else if (this.condition === "sunny") {
            for (let i = 0; i < 45; i++) {
                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    radius: Math.random() * 2.2 + 1,
                    speedY: -(Math.random() * 0.5 + 0.2),
                    speedX: (Math.random() - 0.5) * 0.4,
                    alpha: Math.random() * 0.4 + 0.2
                });
            }
        } else if (this.condition === "night") {
            for (let i = 0; i < 75; i++) {
                this.particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h * 0.65,
                    radius: Math.random() * 1.8 + 0.6,
                    alpha: Math.random() * 0.7 + 0.2,
                    twinkleSpeed: Math.random() * 0.02 + 0.01,
                    growing: Math.random() > 0.5
                });
            }
        }
    }

    animate() {
        if (!this.ctx || !this.canvas) return;
        this.frame++;
        const w = this.canvas.width;
        const h = this.canvas.height;

        this.ctx.clearRect(0, 0, w, h);

        // Thunderstorm lightning flash check
        if (this.condition === "storm") {
            if (Math.random() < 0.006 && this.lightningFlash <= 0) {
                this.lightningFlash = 4;
            }
            if (this.lightningFlash > 0) {
                this.ctx.fillStyle = `rgba(255, 255, 255, ${this.lightningFlash * 0.08})`;
                this.ctx.fillRect(0, 0, w, h);
                this.lightningFlash--;
            }
        }

        for (let p of this.particles) {
            if (this.condition === "rain" || this.condition === "storm") {
                this.ctx.strokeStyle = `rgba(165, 214, 255, ${p.alpha})`;
                this.ctx.lineWidth = 1.5;
                this.ctx.beginPath();
                this.ctx.moveTo(p.x, p.y);
                this.ctx.lineTo(p.x + p.speedX * 2, p.y + p.length);
                this.ctx.stroke();

                p.x += p.speedX;
                p.y += p.speedY;
                if (p.y > h) { p.y = -p.length; p.x = Math.random() * w; }
                if (p.x > w) { p.x = 0; }
            } else if (this.condition === "snow") {
                p.angle += p.angleSpeed;
                p.x += p.speedX + Math.sin(p.angle) * 0.6;
                p.y += p.speedY;

                this.ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fill();

                if (p.y > h) { p.y = -10; p.x = Math.random() * w; }
                if (p.x > w) { p.x = 0; } else if (p.x < 0) { p.x = w; }
            } else if (this.condition === "fog") {
                p.x += p.speedX;
                const grad = this.ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, p.radius);
                grad.addColorStop(0, `rgba(200, 215, 230, ${p.alpha})`);
                grad.addColorStop(1, "rgba(200, 215, 230, 0)");

                this.ctx.fillStyle = grad;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fill();

                if (p.x - p.radius > w) { p.x = -p.radius; p.y = Math.random() * h; }
            } else if (this.condition === "sunny") {
                p.y += p.speedY;
                p.x += p.speedX;

                const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
                grad.addColorStop(0, `rgba(253, 224, 71, ${p.alpha})`);
                grad.addColorStop(1, "rgba(253, 224, 71, 0)");

                this.ctx.fillStyle = grad;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
                this.ctx.fill();

                if (p.y < -20) { p.y = h + 10; p.x = Math.random() * w; }
            } else if (this.condition === "night") {
                if (p.growing) {
                    p.alpha += p.twinkleSpeed;
                    if (p.alpha >= 0.9) p.growing = false;
                } else {
                    p.alpha -= p.twinkleSpeed;
                    if (p.alpha <= 0.2) p.growing = true;
                }

                this.ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

const canvasEngine = new WeatherCanvasEngine("weatherCanvas");

// Initialize Theme & Unit
initThemeAndUnit();

function initThemeAndUnit() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (currentTheme === "light") {
        if (themeIcon) themeIcon.className = "fa-solid fa-sun";
        if (themeLabel) themeLabel.textContent = "Light Mode";
    } else {
        if (themeIcon) themeIcon.className = "fa-solid fa-moon";
        if (themeLabel) themeLabel.textContent = "Dark Mode";
    }

    if (unitLabel) {
        unitLabel.textContent = currentUnit === "C" ? "°C / km/h" : "°F / mph";
    }
}

// Landing Page Transition
if (startBtn) {
    startBtn.addEventListener("click", function () {
        landingPage.style.opacity = "0";
        setTimeout(function () {
            landingPage.style.display = "none";
            dashboard.classList.remove("hidden");
            dashboard.style.display = "flex";
            updateClock();
            renderChips();
            searchCityByName("Delhi");
        }, 450);
    });
}

// Hero 3D Parallax
if (hero) {
    hero.addEventListener("mousemove", (event) => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
        hero.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-4px)`;

        floatingOrbs.forEach((orb, index) => {
            const depth = (index + 1) * 4;
            orb.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
        });
    });

    hero.addEventListener("mouseleave", () => {
        hero.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)";
        floatingOrbs.forEach((orb) => {
            orb.style.transform = "translate(0px, 0px)";
        });
    });
}

// Live Digital Clock
function updateClock() {
    const now = new Date();
    if (liveTime) {
        liveTime.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
    }
    setTimeout(updateClock, 1000);
}

// Toast Notification System
function showToast(message, type = "info") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = "fa-circle-info";
    if (type === "success") iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-circle-exclamation";

    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(50px)";
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Skeleton Loader Helpers
function showSkeleton() {
    if (skeletonOverlay) {
        skeletonOverlay.classList.remove("hidden");
    }
}

function hideSkeleton() {
    if (skeletonOverlay) {
        setTimeout(() => {
            skeletonOverlay.classList.add("hidden");
        }, 380);
    }
}

// Unit Toggling & Math Formatting
if (unitToggle) {
    unitToggle.addEventListener("click", () => {
        currentUnit = currentUnit === "C" ? "F" : "C";
        localStorage.setItem("weatherSphereUnit", currentUnit);
        unitLabel.textContent = currentUnit === "C" ? "°C / km/h" : "°F / mph";
        showToast(`Switched units to ${currentUnit === "C" ? "Metric (°C)" : "Imperial (°F)"}`, "info");
        if (currentWeatherData) {
            renderWeatherDisplay(currentWeatherData, currentAqiData, currentCityName);
        }
    });
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("weatherSphereTheme", currentTheme);
        document.documentElement.setAttribute("data-theme", currentTheme);
        if (currentTheme === "light") {
            themeIcon.className = "fa-solid fa-sun";
            themeLabel.textContent = "Light Mode";
        } else {
            themeIcon.className = "fa-solid fa-moon";
            themeLabel.textContent = "Dark Mode";
        }
        showToast(`Switched to ${currentTheme === "dark" ? "Dark" : "Light"} theme`, "info");
    });
}

function formatTemp(celsiusVal) {
    if (celsiusVal === undefined || celsiusVal === null || isNaN(celsiusVal)) return "--";
    if (currentUnit === "C") {
        return `${Math.round(celsiusVal)}°C`;
    } else {
        return `${Math.round(celsiusVal * (9 / 5) + 32)}°F`;
    }
}

function formatSpeed(kmhVal) {
    if (kmhVal === undefined || kmhVal === null || isNaN(kmhVal)) return "--";
    if (currentUnit === "C") {
        return `${Math.round(kmhVal)} km/h`;
    } else {
        return `${Math.round(kmhVal * 0.621371)} mph`;
    }
}

// Favorite & Recent City Chips
function renderChips() {
    if (!chipsContainer) return;
    chipsContainer.innerHTML = "";

    favorites.forEach(city => {
        const chip = document.createElement("button");
        chip.className = "city-chip favorite";
        chip.innerHTML = `<i class="fa-solid fa-star"></i><span>${city}</span>`;
        chip.addEventListener("click", () => searchCityByName(city));
        chipsContainer.appendChild(chip);
    });

    recentSearches.forEach(city => {
        if (!favorites.some(f => f.toLowerCase() === city.toLowerCase())) {
            const chip = document.createElement("button");
            chip.className = "city-chip";
            chip.innerHTML = `<i class="fa-solid fa-clock-rotate-left"></i><span>${city}</span>`;
            chip.addEventListener("click", () => searchCityByName(city));
            chipsContainer.appendChild(chip);
        }
    });

    updateFavoriteButtonState();
}

function updateFavoriteButtonState() {
    if (!favoriteBtn || !favoriteIcon) return;
    const baseName = currentCityName.split(",")[0].trim();
    const isStar = favorites.some(f => f.toLowerCase() === baseName.toLowerCase());
    if (isStar) {
        favoriteBtn.classList.add("starred");
        favoriteIcon.className = "fa-solid fa-star";
    } else {
        favoriteBtn.classList.remove("starred");
        favoriteIcon.className = "fa-regular fa-star";
    }
}

if (favoriteBtn) {
    favoriteBtn.addEventListener("click", () => {
        const baseName = currentCityName.split(",")[0].trim();
        const index = favorites.findIndex(f => f.toLowerCase() === baseName.toLowerCase());
        if (index > -1) {
            favorites.splice(index, 1);
            showToast(`Removed ${baseName} from favorites`, "info");
        } else {
            favorites.unshift(baseName);
            if (favorites.length > 8) favorites.pop();
            showToast(`Added ${baseName} to favorites! ⭐`, "success");
        }
        localStorage.setItem("weatherSphereFavorites", JSON.stringify(favorites));
        renderChips();
    });
}

function addToRecents(cityNameStr) {
    const baseName = cityNameStr.split(",")[0].trim();
    if (!baseName) return;
    recentSearches = recentSearches.filter(c => c.toLowerCase() !== baseName.toLowerCase());
    recentSearches.unshift(baseName);
    if (recentSearches.length > 6) recentSearches.pop();
    localStorage.setItem("weatherSphereRecents", JSON.stringify(recentSearches));
    renderChips();
}

// ==========================================
// LIVE WEATHER & REAL AIR QUALITY API ENGINE
// ==========================================
async function searchCityByName(nameQuery) {
    if (!nameQuery) return;
    const cleanedQuery = nameQuery.trim();
    if (!cleanedQuery) return;

    showSkeleton();
    if (searchBtn) searchBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
    
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanedQuery)}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (geoData && geoData.results && geoData.results.length > 0) {
            const loc = geoData.results[0];
            const displayName = `${loc.name}${loc.country_code ? `, ${loc.country_code.toUpperCase()}` : ""}`;
            await fetchWeatherByCoords(loc.latitude, loc.longitude, displayName);
        } else {
            showToast(`Could not find city "${cleanedQuery}". Please verify spelling and try again.`, "error");
            hideSkeleton();
        }
    } catch (err) {
        console.error("API network error:", err);
        showToast("Network error while connecting to global live radar.", "error");
        hideSkeleton();
    } finally {
        if (searchBtn) searchBtn.textContent = "Search";
        if (cityInput) cityInput.value = "";
    }
}

async function fetchWeatherByCoords(lat, lon, displayLocationName) {
    showSkeleton();
    try {
        // Fetch real-time weather & forecast
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m&hourly=temperature_2m,weather_code,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,sunrise,sunset&timezone=auto`;
        
        // Fetch real-time Air Quality Index (AQI) from Open-Meteo Air Quality API
        const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi&timezone=auto`;

        const [weatherRes, aqiRes] = await Promise.all([
            fetch(weatherUrl),
            fetch(aqiUrl).catch(() => null)
        ]);

        const weatherData = await weatherRes.json();
        let aqiData = null;
        if (aqiRes && aqiRes.ok) {
            aqiData = await aqiRes.json().catch(() => null);
        }

        if (weatherData && weatherData.current) {
            currentWeatherData = weatherData;
            currentAqiData = aqiData;
            currentCityName = displayLocationName;
            addToRecents(displayLocationName);
            renderWeatherDisplay(weatherData, aqiData, displayLocationName);
        } else {
            throw new Error("Invalid forecast payload returned from radar.");
        }
    } catch (err) {
        console.error("Error retrieving live data:", err);
        showToast("Error retrieving forecast for this location.", "error");
    } finally {
        hideSkeleton();
    }
}

// GPS Current Location Handler
if (locationBtn) {
    locationBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
            showToast("Geolocation is not supported by your browser.", "error");
            return;
        }

        showSkeleton();
        locationBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
        showToast("Locating GPS position...", "info");

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                locationBtn.innerHTML = `<i class="fa-solid fa-location-dot"></i>`;
                await fetchWeatherByCoords(latitude, longitude, "📍 My GPS Location");
                showToast("Updated forecast for your live GPS location!", "success");
            },
            (error) => {
                locationBtn.innerHTML = `<i class="fa-solid fa-location-dot"></i>`;
                showToast("Location access denied or unavailable.", "error");
                hideSkeleton();
            },
            { timeout: 10000 }
        );
    });
}

// WMO Code Mapping to Local Assets, Moods, and Canvas Graphics
function mapWmoCode(code, isDay = 1) {
    if (code === 0) {
        return {
            icon: isDay ? "sunny" : "night",
            desc: isDay ? "Sunny & Clear" : "Clear Starry Night",
            mood: isDay ? "Golden glow" : "Starry night",
            note: isDay ? "Bright and energetic" : "Calm and peaceful",
            bg: isDay ? "linear-gradient(135deg,#fdb813,#ff7a00)" : "linear-gradient(135deg,#1b2735,#090a0f)",
            canvasEffect: isDay ? "sunny" : "night"
        };
    }
    if (code === 1 || code === 2 || code === 3) {
        return {
            icon: "cloudy",
            desc: code === 1 ? "Mainly Clear" : code === 2 ? "Partly Cloudy" : "Overcast Clouds",
            mood: "Gentle clouds",
            note: "Pleasant balanced atmosphere",
            bg: "linear-gradient(135deg,#4b6cb7,#182848)",
            canvasEffect: isDay ? "sunny" : "night"
        };
    }
    if (code === 45 || code === 48) {
        return {
            icon: "fog",
            desc: "Fog & Haze",
            mood: "Soft haze",
            note: "Low visibility and quiet",
            bg: "linear-gradient(135deg,#616161,#9bc5c3)",
            canvasEffect: "fog"
        };
    }
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
        return {
            icon: "rain",
            desc: "Rain Showers",
            mood: "Fresh drizzle",
            note: "Reflective and serene",
            bg: "linear-gradient(135deg,#1565c0,#42a5f5)",
            canvasEffect: "rain"
        };
    }
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
        return {
            icon: "snow",
            desc: "Snowfall",
            mood: "Winter wonderland",
            note: "Crisp and chilly outside",
            bg: "linear-gradient(135deg,#83a4d4,#b6fbff)",
            canvasEffect: "snow"
        };
    }
    if (code >= 95) {
        return {
            icon: "storm",
            desc: "Thunderstorm",
            mood: "Electric energy",
            note: "Stay indoors and safe",
            bg: "linear-gradient(135deg,#373b44,#4286f4)",
            canvasEffect: "storm"
        };
    }
    return {
        icon: "cloudy",
        desc: "Variable Weather",
        mood: "Balanced climate",
        note: "Gentle breeze",
        bg: "linear-gradient(135deg,#4facfe,#00f2fe)",
        canvasEffect: "sunny"
    };
}

// Render Weather Display using 100% Real Live Data
function renderWeatherDisplay(data, aqiData, displayName) {
    const cur = data.current;
    const daily = data.daily;
    const hourly = data.hourly;
    const wmo = mapWmoCode(cur.weather_code, cur.is_day);

    if (cityName) cityName.textContent = displayName;
    if (temperature) temperature.textContent = formatTemp(cur.temperature_2m);
    if (feelsLikeVal) feelsLikeVal.textContent = formatTemp(cur.apparent_temperature);
    if (tempHigh) tempHigh.textContent = daily && daily.temperature_2m_max ? formatTemp(daily.temperature_2m_max[0]) : "--";
    if (tempLow) tempLow.textContent = daily && daily.temperature_2m_min ? formatTemp(daily.temperature_2m_min[0]) : "--";
    
    if (description) description.textContent = wmo.desc;
    if (weatherIcon) weatherIcon.src = `assets/icon/${wmo.icon}.png`;
    if (weatherMood) weatherMood.textContent = wmo.mood;
    if (moodText) moodText.textContent = wmo.note;

    if (humidity) humidity.textContent = `${Math.round(cur.relative_humidity_2m)}%`;
    if (wind) wind.textContent = formatSpeed(cur.wind_speed_10m);
    if (pressure) pressure.textContent = `${Math.round(cur.surface_pressure)} hPa`;

    // UV Index and Sunrise / Sunset
    if (daily && daily.uv_index_max) {
        uvIndex.textContent = `${Math.round(daily.uv_index_max[0])} (Max)`;
    } else {
        uvIndex.textContent = "--";
    }

    if (daily && daily.sunrise && daily.sunset) {
        const sr = new Date(daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const ss = new Date(daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        sunTimes.textContent = `${sr} / ${ss}`;
    } else {
        sunTimes.textContent = "--";
    }

    // Visibility from hourly
    if (hourly && hourly.visibility && hourly.visibility.length > 0) {
        const visKm = Math.round(hourly.visibility[0] / 1000);
        visibility.textContent = currentUnit === "C" ? `${visKm} km` : `${Math.round(visKm * 0.621)} mi`;
    } else {
        visibility.textContent = "10 km";
    }

    // Real Air Quality Index (AQI) display without dummy random numbers
    if (aqiBadge) {
        if (aqiData && aqiData.current && aqiData.current.us_aqi !== undefined && aqiData.current.us_aqi !== null) {
            const aqiVal = Math.round(aqiData.current.us_aqi);
            let aqiText = "Good";
            if (aqiVal > 50 && aqiVal <= 100) aqiText = "Moderate";
            else if (aqiVal > 100 && aqiVal <= 150) aqiText = "Sensitive";
            else if (aqiVal > 150) aqiText = "Unhealthy";
            aqiBadge.textContent = `AQI: ${aqiVal} (${aqiText})`;
            aqiBadge.style.display = "inline-block";
        } else {
            aqiBadge.textContent = "AQI: Real-time air data unavailable";
        }
    }

    // Update Canvas Particle Effect and Theme Background
    canvasEngine.setCondition(wmo.canvasEffect);
    document.body.style.background = wmo.bg;

    updateFavoriteButtonState();
    renderHourlyForecast(hourly);
    renderDailyForecast(daily);
}

// Render 24-Hour Forecast Strip
function renderHourlyForecast(hourly) {
    if (!hourlyScroll) return;
    hourlyScroll.innerHTML = "";
    if (!hourly || !hourly.time) return;

    const now = new Date();
    let startIdx = 0;
    for (let i = 0; i < hourly.time.length; i++) {
        if (new Date(hourly.time[i]) >= now) {
            startIdx = i;
            break;
        }
    }

    const endIdx = Math.min(startIdx + 24, hourly.time.length);
    for (let i = startIdx; i < endIdx; i += 2) {
        const timeStr = new Date(hourly.time[i]).toLocaleTimeString([], { hour: 'numeric' });
        const wmo = mapWmoCode(hourly.weather_code[i], 1);
        const tempStr = formatTemp(hourly.temperature_2m[i]);

        const card = document.createElement("div");
        card.className = "hourly-card";
        card.innerHTML = `
            <span class="hourly-time">${i === startIdx ? "Now" : timeStr}</span>
            <img src="assets/icon/${wmo.icon}.png" alt="Icon">
            <span class="hourly-temp">${tempStr}</span>
        `;
        hourlyScroll.appendChild(card);
    }
}

// Render 7-Day Daily Forecast Grid
function renderDailyForecast(daily) {
    if (!dailyGrid) return;
    dailyGrid.innerHTML = "";
    if (!daily || !daily.time) return;

    const daysCount = Math.min(daily.time.length, 7);
    const overallMin = Math.min(...daily.temperature_2m_min.slice(0, daysCount));
    const overallMax = Math.max(...daily.temperature_2m_max.slice(0, daysCount));
    const totalRange = Math.max(overallMax - overallMin, 5);

    for (let i = 0; i < daysCount; i++) {
        const dateObj = new Date(daily.time[i]);
        const dayName = i === 0 ? "Today" : dateObj.toLocaleDateString([], { weekday: 'short' });
        const wmo = mapWmoCode(daily.weather_code[i], 1);
        const minVal = daily.temperature_2m_min[i];
        const maxVal = daily.temperature_2m_max[i];

        const leftPct = ((minVal - overallMin) / totalRange) * 100;
        const widthPct = Math.max(((maxVal - minVal) / totalRange) * 100, 15);

        const row = document.createElement("div");
        row.className = "daily-row";
        row.innerHTML = `
            <span class="daily-day">${dayName}</span>
            <img src="assets/icon/${wmo.icon}.png" alt="Condition">
            <div class="temp-bar-track">
                <div class="temp-bar-fill" style="margin-left: ${leftPct}%; width: ${widthPct}%;"></div>
            </div>
            <div class="daily-temps">
                <span class="min-temp">${formatTemp(minVal)}</span> / <span>${formatTemp(maxVal)}</span>
            </div>
        `;
        dailyGrid.appendChild(row);
    }
}

// Search Button Listeners
if (searchBtn) searchBtn.addEventListener("click", () => searchCityByName(cityInput.value));
if (cityInput) {
    cityInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") searchCityByName(cityInput.value);
    });
}

// Task Manager & Filters
function saveTasks() {
    localStorage.setItem("weatherSphereTasks", JSON.stringify(tasks));
}

function renderTasks() {
    if (!taskList) return;
    taskList.innerHTML = "";

    const filtered = tasks.filter(task => {
        if (currentTaskFilter === "active") return !task.completed;
        if (currentTaskFilter === "completed") return task.completed;
        return true;
    });

    if (filtered.length === 0) {
        taskList.innerHTML = `<li class="empty-state">No ${currentTaskFilter === "all" ? "" : currentTaskFilter} tasks. Add one or get smart suggestions!</li>`;
        return;
    }

    filtered.forEach((task) => {
        const originalIndex = tasks.indexOf(task);
        const li = document.createElement("li");
        li.className = `task-item${task.completed ? " completed" : ""}`;
        
        const priorityClass = task.priority === "high" ? "priority-high" : task.priority === "low" ? "priority-low" : "priority-med";
        const priorityLabel = task.priority === "high" ? "High" : task.priority === "low" ? "Low" : "Med";

        li.innerHTML = `
            <label>
                <input type="checkbox" ${task.completed ? "checked" : ""} data-index="${originalIndex}">
                <span class="priority-badge ${priorityClass}">${priorityLabel}</span>
                <span class="task-text">${task.text}</span>
            </label>
            <button class="delete-task" data-index="${originalIndex}" aria-label="Delete task">×</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    const priority = taskPriority ? taskPriority.value : "med";
    tasks.unshift({ text, completed: false, priority });
    taskInput.value = "";
    saveTasks();
    renderTasks();
    showToast("Task added to Focus checklist", "success");
}

function toggleTask(index) {
    if (!tasks[index]) return;
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    if (!tasks[index]) return;
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    showToast("Task deleted", "info");
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentTaskFilter = btn.dataset.filter;
        renderTasks();
    });
});

if (addTaskBtn) addTaskBtn.addEventListener("click", addTask);
if (taskInput) {
    taskInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") addTask();
    });
}

if (taskList) {
    taskList.addEventListener("click", (e) => {
        const target = e.target;
        if (target.matches("input[type='checkbox']")) {
            toggleTask(Number(target.dataset.index));
        }
        if (target.matches(".delete-task")) {
            deleteTask(Number(target.dataset.index));
        }
    });
}

// Smart Weather Task Generator based on Real Live Weather Data
if (suggestTaskBtn) {
    suggestTaskBtn.addEventListener("click", () => {
        const tempVal = currentWeatherData && currentWeatherData.current ? currentWeatherData.current.temperature_2m : 25;
        const code = currentWeatherData && currentWeatherData.current ? currentWeatherData.current.weather_code : 1;
        
        let suggestion = "Review daily schedule and take a quick outdoor walk.";
        if (code >= 51 && code <= 67) {
            suggestion = "Take a sturdy umbrella and double-check car wiper blades.";
        } else if (code >= 95) {
            suggestion = "Unplug sensitive electronics and plan indoor activities during thunderstorm.";
        } else if (code >= 71) {
            suggestion = "Wear insulated winter coat and clear walkways of snow.";
        } else if (tempVal > 33) {
            suggestion = "Apply SPF 50 sunscreen and carry a cold water bottle.";
        } else if (tempVal < 10) {
            suggestion = "Wear thermal layers and enjoy a warm cup of herbal tea.";
        } else if (code === 0) {
            suggestion = "Great evening for outdoor jogging or watering plants in the garden.";
        }

        tasks.unshift({ text: `✨ ${suggestion}`, completed: false, priority: "med" });
        saveTasks();
        renderTasks();
        showToast("Generated weather suggestion task!", "success");
    });
}

// Schedule & Calendar Controller
function saveEvents() {
    localStorage.setItem("weatherSphereEvents", JSON.stringify(events));
}

function formatDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function renderCalendar() {
    if (!calendarGrid || !calendarTitle) return;
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    calendarTitle.textContent = currentDate.toLocaleDateString([], { month: "long", year: "numeric" });

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    calendarGrid.innerHTML = "";

    const headerDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    headerDays.forEach(day => {
        const header = document.createElement("div");
        header.className = "day-cell";
        header.textContent = day;
        header.style.opacity = "0.7";
        header.style.textAlign = "center";
        calendarGrid.appendChild(header);
    });

    for (let i = startDay - 1; i >= 0; i--) {
        const cell = document.createElement("div");
        cell.className = "day-cell muted";
        cell.textContent = prevMonthDays - i;
        calendarGrid.appendChild(cell);
    }

    for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement("button");
        cell.className = "day-cell";
        const date = new Date(year, month, day);
        const key = formatDateKey(date);
        cell.textContent = day;

        if (date.toDateString() === new Date().toDateString()) {
            cell.classList.add("today");
        }
        if (key === formatDateKey(selectedDate)) {
            cell.classList.add("active");
        }
        if (events[key] && events[key].length > 0) {
            cell.classList.add("has-event");
        }

        cell.addEventListener("click", () => {
            selectedDate = date;
            updateSelectedDate();
            renderCalendar();
            renderEvents();
        });

        calendarGrid.appendChild(cell);
    }

    const remainingCells = 42 - calendarGrid.children.length;
    for (let day = 1; day <= remainingCells; day++) {
        const cell = document.createElement("div");
        cell.className = "day-cell muted";
        cell.textContent = day;
        calendarGrid.appendChild(cell);
    }

    updateSelectedDate();
}

function updateSelectedDate() {
    if (!selectedDateLabel) return;
    selectedDateLabel.textContent = `Selected: ${selectedDate.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}`;
}

function renderEvents() {
    if (!eventList) return;
    const key = formatDateKey(selectedDate);
    const list = events[key] || [];
    eventList.innerHTML = "";

    if (list.length === 0) {
        eventList.innerHTML = '<li class="empty-state">No scheduled events for this date. Add one below.</li>';
        return;
    }

    list.forEach((ev, idx) => {
        const li = document.createElement("li");
        const timeStr = typeof ev === "object" && ev.time ? `<span class="event-time-tag">${ev.time}</span>` : "";
        const textStr = typeof ev === "object" ? ev.text : ev;

        li.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                ${timeStr}
                <span>${textStr}</span>
            </div>
            <button class="delete-event" data-index="${idx}" aria-label="Delete event">×</button>
        `;
        eventList.appendChild(li);
    });
}

function addEvent() {
    const text = eventInput ? eventInput.value.trim() : "";
    const time = eventTimeInput ? eventTimeInput.value : "";
    if (!text) return;

    const key = formatDateKey(selectedDate);
    if (!events[key]) events[key] = [];
    
    events[key].push({ time, text });
    if (eventInput) eventInput.value = "";
    
    saveEvents();
    renderCalendar();
    renderEvents();
    showToast("Event added to calendar schedule", "success");
}

function deleteEvent(index) {
    const key = formatDateKey(selectedDate);
    if (!events[key] || !events[key][index]) return;
    events[key].splice(index, 1);
    if (events[key].length === 0) delete events[key];
    saveEvents();
    renderCalendar();
    renderEvents();
    showToast("Event removed from calendar", "info");
}

if (addEventBtn) addEventBtn.addEventListener("click", addEvent);
if (eventInput) {
    eventInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") addEvent();
    });
}

if (eventList) {
    eventList.addEventListener("click", (e) => {
        const target = e.target;
        if (target.matches(".delete-event")) {
            deleteEvent(Number(target.dataset.index));
        }
    });
}

if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", () => {
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        renderCalendar();
    });
}

if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
        renderCalendar();
    });
}

// Initial Renders
renderTasks();
renderCalendar();
renderEvents();