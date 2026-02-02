const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current_weather=true&hourly=temperature_2m';

const tempEl = document.getElementById('temp');
const descEl = document.getElementById('desc');
const windEl = document.getElementById('wind');
const iconEl = document.getElementById('weather-icon');
const lastUpdatedEl = document.getElementById('last-updated');
const weatherCard = document.getElementById('weather-card');
const forecastContainer = document.getElementById('forecast-container');

function getWeatherIcon(weatherCode) {
  if (weatherCode === 0) return 'fas fa-sun';
  if ([1,2,3].includes(weatherCode)) return 'fas fa-cloud-sun';
  if ([45,48].includes(weatherCode)) return 'fas fa-smog';
  if ([51,53,55,61,63,65,80,81,82].includes(weatherCode)) return 'fas fa-cloud-showers-heavy';
  if ([71,73,75,77].includes(weatherCode)) return 'fas fa-snowflake';
  if ([95,96,99].includes(weatherCode)) return 'fas fa-bolt';
  return 'fas fa-cloud';
}

function setBackground(temperature) {
  if (temperature <= 10) weatherCard.style.background = 'rgba(0, 191, 255, 0.3)'; // cold
  else if (temperature <= 25) weatherCard.style.background = 'rgba(255, 215, 0, 0.3)'; // warm
  else weatherCard.style.background = 'rgba(255, 69, 0, 0.3)'; // hot
}

async function getWeather() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    const weather = data.current_weather;

    tempEl.innerHTML = `${weather.temperature.toFixed(1)}°C`;
    descEl.innerHTML = `Wind ${weather.windspeed} km/h`;
    windEl.innerHTML = `Wind Direction: ${weather.winddirection}°`;

    const iconClass = getWeatherIcon(weather.weathercode);
    iconEl.innerHTML = `<i class="${iconClass}"></i>`;

    setBackground(weather.temperature);

    const now = new Date();
    lastUpdatedEl.innerHTML = `Last Updated: ${now.toLocaleTimeString()}`;

    // Optional: Hourly forecast
    forecastContainer.innerHTML = '';
    if (data.hourly) {
      for (let i = 0; i < 6; i++) { // show next 6 hours
        const hour = new Date(data.hourly.time[i]).getHours();
        const temp = data.hourly.temperature_2m[i];
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `<p>${hour}:00</p><p>${temp.toFixed(0)}°C</p>`;
        forecastContainer.appendChild(card);
      }
    }

  } catch (error) {
    tempEl.innerHTML = '--';
    descEl.innerHTML = 'Error fetching data';
    windEl.innerHTML = '';
    console.error(error);
  }
}

getWeather();
setInterval(getWeather, 600000); // refresh every 10 minutes
