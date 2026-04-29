function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    // Fake weather database
    const weatherDatabase = {
        delhi: {
            temp: 32,
            desc: "Sunny",
            humidity: 40,
            wind: 3,
            icon: "01d"
        },
        mumbai: {
            temp: 28,
            desc: "Cloudy",
            humidity: 70,
            wind: 5,
            icon: "03d"
        },
        london: {
            temp: 18,
            desc: "Rainy",
            humidity: 80,
            wind: 6,
            icon: "09d"
        },
        tokyo: {
            temp: 22,
            desc: "Clear Sky",
            humidity: 50,
            wind: 4,
            icon: "01d"
        }
    };

    const data = weatherDatabase[city.toLowerCase()];

    if (!data) {
        alert("City not in demo database. Try: Delhi, Mumbai, London, Tokyo");
        return;
    }

    document.getElementById("weatherCard").style.display = "block";
    document.getElementById("cityName").innerText = city;

    const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
    document.getElementById("weatherIcon").src = iconUrl;

    document.getElementById("temperature").innerText = `🌡 Temperature: ${data.temp} °C`;
    document.getElementById("description").innerText = `🌥 Weather: ${data.desc}`;
    document.getElementById("humidity").innerText = `💧 Humidity: ${data.humidity}%`;
    document.getElementById("wind").innerText = `🌬 Wind Speed: ${data.wind} m/s`;
}