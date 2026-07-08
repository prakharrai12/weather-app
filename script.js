const landingPage = document.getElementById("landingPage");
const dashboard = document.getElementById("dashboard");
const startBtn = document.getElementById("startBtn");
const hero = document.querySelector(".hero");
const floatingOrbs = document.querySelectorAll(".background-orb");

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weatherIcon");
const weatherCard = document.querySelector(".weather-card");
const weatherMood = document.getElementById("weatherMood");
const moodText = document.getElementById("moodText");
const liveTime = document.getElementById("liveTime");

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const calendarTitle = document.getElementById("calendarTitle");
const calendarGrid = document.getElementById("calendarGrid");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const eventInput = document.getElementById("eventInput");
const addEventBtn = document.getElementById("addEventBtn");
const eventList = document.getElementById("eventList");
const selectedDateLabel = document.getElementById("selectedDateLabel");

let currentDate = new Date();
let selectedDate = new Date();
const tasks = JSON.parse(localStorage.getItem("weatherSphereTasks") || "[]");
const events = JSON.parse(localStorage.getItem("weatherSphereEvents") || "{}" );

startBtn.addEventListener("click", function () {
    landingPage.style.opacity = "0";
    setTimeout(function () {
        landingPage.style.display = "none";
        dashboard.classList.remove("hidden");
        dashboard.style.display = "block";
        updateClock();
    }, 500);
});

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

const weatherData = {
    delhi: {
        temp: "32°C",
        desc: "Sunny",
        humidity: "55%",
        wind: "14 km/h",
        visibility: "10 km",
        pressure: "1013 hPa",
        icon: "sunny",
        background: "linear-gradient(135deg,#fdb813,#ff7a00)",
        mood: "Golden glow",
        note: "Bright and bold"
    },
    mumbai: {
        temp: "29°C",
        desc: "Cloudy",
        humidity: "80%",
        wind: "18 km/h",
        visibility: "8 km",
        pressure: "1009 hPa",
        icon: "cloudy",
        background: "linear-gradient(135deg,#607d8b,#90a4ae)",
        mood: "Soft overcast",
        note: "Cool and calm"
    },
    tokyo: {
        temp: "21°C",
        desc: "Rainy",
        humidity: "70%",
        wind: "9 km/h",
        visibility: "6 km",
        pressure: "1005 hPa",
        icon: "rain",
        background: "linear-gradient(135deg,#1565c0,#42a5f5)",
        mood: "Fresh drizzle",
        note: "Reflective and serene"
    },
    london: {
        temp: "16°C",
        desc: "Foggy",
        humidity: "82%",
        wind: "20 km/h",
        visibility: "4 km",
        pressure: "1018 hPa",
        icon: "fog",
        background: "linear-gradient(135deg,#757575,#bdbdbd)",
        mood: "Gentle haze",
        note: "Quiet and elegant"
    }
};

function updateClock() {
    const now = new Date();
    liveTime.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setTimeout(updateClock, 1000);
}

function searchWeather() {
    const city = cityInput.value.trim().toLowerCase();

    if (weatherData[city]) {
        const weather = weatherData[city];
        cityName.textContent = city.charAt(0).toUpperCase() + city.slice(1);
        temperature.textContent = weather.temp;
        description.textContent = weather.desc;
        humidity.textContent = weather.humidity;
        wind.textContent = weather.wind;
        visibility.textContent = weather.visibility;
        pressure.textContent = weather.pressure;
        weatherIcon.src = `assets/icon/${weather.icon}.png`;
        weatherMood.textContent = weather.mood;
        moodText.textContent = weather.note;
        document.body.style.background = weather.background;
        weatherCard.classList.remove("pulse");
        void weatherCard.offsetWidth;
        weatherCard.classList.add("pulse");
        cityInput.value = "";
    } else {
        cityName.textContent = "City Not Found";
        temperature.textContent = "--";
        description.textContent = "Please Try Again";
        humidity.textContent = "--";
        wind.textContent = "--";
        visibility.textContent = "--";
        pressure.textContent = "--";
        weatherIcon.src = "assets/icon/cloudy.png";
        weatherMood.textContent = "Balanced climate";
        moodText.textContent = "Gentle breeze";
    }
}

function saveTasks() {
    localStorage.setItem("weatherSphereTasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-state">No tasks yet. Add one above.</li>';
        return;
    }

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = `task-item${task.completed ? " completed" : ""}`;
        li.innerHTML = `
            <label>
                <input type="checkbox" ${task.completed ? "checked" : ""} data-index="${index}">
                <span>${task.text}</span>
            </label>
            <button class="delete-task" data-index="${index}" aria-label="Delete task">×</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.unshift({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function saveEvents() {
    localStorage.setItem("weatherSphereEvents", JSON.stringify(events));
}

function formatDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function renderCalendar() {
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
        if (events[key]) {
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
    selectedDateLabel.textContent = `Selected: ${selectedDate.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}`;
}

function renderEvents() {
    const key = formatDateKey(selectedDate);
    const list = events[key] || [];
    eventList.innerHTML = "";

    if (list.length === 0) {
        eventList.innerHTML = '<li class="empty-state">No events yet for this date.</li>';
        return;
    }

    list.forEach(eventText => {
        const li = document.createElement("li");
        li.textContent = eventText;
        eventList.appendChild(li);
    });
}

function addEvent() {
    const text = eventInput.value.trim();
    if (!text) return;
    const key = formatDateKey(selectedDate);
    if (!events[key]) events[key] = [];
    events[key].push(text);
    eventInput.value = "";
    saveEvents();
    renderCalendar();
    renderEvents();
}

searchBtn.addEventListener("click", searchWeather);
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") searchWeather();
});

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") addTask();
});
taskList.addEventListener("click", (event) => {
    const target = event.target;
    if (target.matches("input[type='checkbox']")) {
        toggleTask(Number(target.dataset.index));
    }
    if (target.matches(".delete-task")) {
        deleteTask(Number(target.dataset.index));
    }
});

prevMonthBtn.addEventListener("click", () => {
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    renderCalendar();
});

nextMonthBtn.addEventListener("click", () => {
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    renderCalendar();
});

addEventBtn.addEventListener("click", addEvent);
eventInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") addEvent();
});

renderTasks();
renderCalendar();
renderEvents();