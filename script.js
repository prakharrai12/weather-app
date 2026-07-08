// =============================
// WeatherSphere JavaScript
// Version 2.0
// =============================

// HTML Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

// =============================
// Fake Weather Database
// =============================

const weatherData = {

    delhi: {
        temp: "32°C",
        desc: "Sunny",
        humidity: "55%",
        wind: "14 km/h",
        icon: "sunny",
        background: "linear-gradient(135deg,#FDB813,#FF9800)"
    },

    mumbai: {
        temp: "29°C",
        desc: "Cloudy",
        humidity: "80%",
        wind: "18 km/h",
        icon: "cloudy",
        background: "linear-gradient(135deg,#607D8B,#90A4AE)"
    },

    tokyo: {
        temp: "21°C",
        desc: "Rainy",
        humidity: "70%",
        wind: "9 km/h",
        icon: "rain",
        background: "linear-gradient(135deg,#1565C0,#42A5F5)"
    },

    london: {
        temp: "16°C",
        desc: "Foggy",
        humidity: "82%",
        wind: "20 km/h",
        icon: "fog",
        background: "linear-gradient(135deg,#757575,#BDBDBD)"
    }

};

// =============================
// Search Function
// =============================

function searchWeather() {

    const city = cityInput.value.trim().toLowerCase();

    if (weatherData[city]) {

        const weather = weatherData[city];

        cityName.textContent =
            city.charAt(0).toUpperCase() + city.slice(1);

        temperature.textContent = weather.temp;
        description.textContent = weather.desc;
        humidity.textContent = weather.humidity;
        wind.textContent = weather.wind;

        // Change Icon
        weatherIcon.src = `assets/icon/${weather.icon}.png`;

        // Change Background
        document.body.style.background = weather.background;

        // Clear Search Box
        cityInput.value = "";

    } else {

        cityName.textContent = "City Not Found";
        temperature.textContent = "--";
        description.textContent = "Please Try Again";
        humidity.textContent = "--";
        wind.textContent = "--";

        weatherIcon.src = "assets/icons/cloudy.png";

    }

}

// =============================
// Button Click
// =============================

searchBtn.addEventListener("click", searchWeather);

// =============================
// Enter Key Search
// =============================

cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchWeather();

    }

});