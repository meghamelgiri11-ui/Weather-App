<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Weather App</title>

  <style>
    /* Slightly darker gradient background */
    body {
      font-family: "Poppins", sans-serif;
      background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0;
    }

    /* Card layout */
    .weather-app {
      background: rgba(30, 30, 30, 0.85);
      border-radius: 1.5rem;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
      padding: 2rem;
      max-width: 350px;
      width: 90%;
      text-align: center;
      color: #fff;
      animation: floatUp 1s ease-in-out;
    }

    @keyframes floatUp {
      from { transform: translateY(30px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    /* Text styles */
    h1 {
      color: #ffd369;
      margin-bottom: 1.5rem;
    }

    input {
      padding: 0.6rem;
      border-radius: 10px;
      border: none;
      width: 80%;
      outline: none;
      font-size: 1rem;
      background: rgba(255, 255, 255, 0.15);
      color: #fff;
    }

    input::placeholder {
      color: #ddd;
    }

    button {
      margin-top: 1rem;
      background: linear-gradient(90deg, #ff9a9e, #fad0c4);
      border: none;
      color: #333;
      font-weight: 600;
      padding: 0.6rem 1rem;
      border-radius: 10px;
      cursor: pointer;
      transition: 0.3s;
    }

    button:hover {
      background: linear-gradient(90deg, #a1c4fd, #c2e9fb);
    }

    #weatherResult {
      margin-top: 1.5rem;
      line-height: 1.6;
      font-size: 1.1rem;
      color: #fff;
    }

    /* Weather icon styling */
    .weather-icon {
      display: inline-block;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      padding: 10px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
      margin-top: 10px;
    }

    .weather-icon img {
      width: 80px;
      height: 80px;
      filter: brightness(1.2) drop-shadow(0 0 4px rgba(255, 255, 255, 0.9));
    }
  </style>
</head>

<body>
  <div class="weather-app">
    <h1>🌈Weather App</h1>
    <form id="weatherForm">
      <input
        type="text"
        id="cityInput"
        placeholder="Enter City Name (e.g. Bengaluru)"
        required
      />
      <button type="submit">Get Weather 🌤️</button>
    </form>
    <div id="weatherResult" aria-live="polite"></div>
  </div>

  <script>
    const API_KEY = "accbd0a02ec2062d886f8f6cceaa8370";
    const form = document.getElementById("weatherForm");
    const cityInput = document.getElementById("cityInput");
    const resultDiv = document.getElementById("weatherResult");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const city = cityInput.value.trim();
      if (!city) {
        showMessage("⚠️ Please enter a city name.");
        return;
      }
      fetchWeather(city);
    });

    async function fetchWeather(city) {
      resultDiv.innerHTML = "🌍 Fetching weather details...";
      const encodedCity = encodeURIComponent(city);
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${API_KEY}&units=metric`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        if (!res.ok) {
          showMessage(`❌ ${data.message}`);
          speak(`Sorry! I couldn't find the weather for ${city}.`);
          return;
        }
        displayWeather(data);
      } catch (err) {
        console.error(err);
        showMessage("⚠️ Network issue. Please try again.");
        speak("Network issue. Please try again.");
      }
    }

    function displayWeather(data) {
      const temp = Math.round(data.main.temp);
      const humidity = data.main.humidity;
      const condition = data.weather[0].main;
      const desc = data.weather[0].description;
      const icon = data.weather[0].icon;
      const cityName = data.name;
      const country = data.sys.country;

      let emoji = "🌈";
      if (condition.includes("Cloud")) emoji = "☁️";
      else if (condition.includes("Rain")) emoji = "🌧️";
      else if (condition.includes("Clear")) emoji = "☀️";
      else if (condition.includes("Snow")) emoji = "❄️";
      else if (condition.includes("Mist")) emoji = "🌫️";
      else if (condition.includes("Thunderstorm")) emoji = "⛈️";

      resultDiv.innerHTML = `
        <h3>${emoji} ${cityName}, ${country}</h3>
        <p>🌡️ Temperature: <strong>${temp}°C</strong></p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>🌤️ Condition: ${desc}</p>
        <div class="weather-icon">
          <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}" />
        </div>
      `;

      const message = `The weather in ${cityName} is ${desc} with a temperature of ${temp} degrees Celsius and humidity of ${humidity} percent.`;
      speak(message);
    }

    function showMessage(msg) {
      resultDiv.innerHTML = `<p>${msg}</p>`;
    }

    function speak(text) {
      if ("speechSynthesis" in window) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-IN";
        speech.pitch = 1;
        speech.rate = 1;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
      } else {
        console.warn("Speech synthesis not supported.");
      }
    }
  </script>
</body>
</html>
