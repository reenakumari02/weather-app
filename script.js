const apiKey = '6f3a651e72734efbbfb71547250208' // Replace with your actual WeatherAPI key

const searchInput = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');
const cityList = document.querySelectorAll('.cities li');

const tempElement = document.querySelector('.weather-box h1');
const cityElement = document.querySelector('.weather-box h2:nth-of-type(2)');
const timeElement = document.querySelector('.weather-box p');
const iconText = document.querySelector('.icon-text i');
const description = document.querySelector('.icon-text span');

const cloudElement = document.querySelector('.detail:nth-of-type(1) span:last-child');
const humidityElement = document.querySelector('.detail:nth-of-type(2) span:last-child');
const windElement = document.querySelector('.detail:nth-of-type(3) span:last-child');

function fetchWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const weather = data.current;
      const location = data.location;

      
      tempElement.textContent = `${Math.round(weather.temp_c)}°`;
      cityElement.textContent = location.name;

      
      const time = new Date(location.localtime);
      const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateStr = time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
      timeElement.textContent = `${timeStr} ${dateStr}`;

      
      description.textContent = weather.condition.text;
      updateWeatherIcon(weather.condition.text);

      cloudElement.textContent = `${weather.cloud}%`;
      humidityElement.textContent = `${weather.humidity}%`;
      windElement.textContent = `${weather.wind_kph} km/h`;

      
      updateBackground(weather.condition.text, weather.is_day);
    })
   .catch(error => {
  alert('City not found. Please try again.');
  console.error(error); 
});

}

function updateWeatherIcon(condition) {
  const conditionLower = condition.toLowerCase();
  if (conditionLower.includes('cloud')) iconText.className = 'fas fa-cloud';
  else if (conditionLower.includes('sunny')) iconText.className = 'fas fa-sun';
  else if (conditionLower.includes('rain')) iconText.className = 'fas fa-cloud-showers-heavy';
  else if (conditionLower.includes('snow')) iconText.className = 'fas fa-snowflake';
  else if (conditionLower.includes('storm')) iconText.className = 'fas fa-bolt';
  else iconText.className = 'fas fa-smog';
}

function updateBackground(condition, isDay) {
  const body = document.body;
  const conditionLower = condition.toLowerCase();

  let imageUrl = '';

  if (conditionLower.includes('sunny')) {
    imageUrl = isDay
      ? 'https://cdn.pixabay.com/photo/2015/03/03/05/55/sunset-656967_1280.jpg'
      : 'https://cdn.pixabay.com/photo/2016/07/15/22/26/sunset-1520615_1280.jpg';
  } else if (conditionLower.includes('cloud')) {
    imageUrl = isDay
      ? 'https://cdn.pixabay.com/photo/2014/10/23/00/48/cumulus-499176_1280.jpg'
      : 'https://cdn.pixabay.com/photo/2016/07/03/12/09/sky-1494656_1280.jpg';
  } else if (conditionLower.includes('rain')) {
    imageUrl = 'https://cdn.pixabay.com/photo/2021/05/10/14/48/rain-6243559_1280.jpg';
  } else if (conditionLower.includes('snow')) {
    imageUrl ='https://cdn.pixabay.com/photo/2016/11/23/14/54/snow-1853352_1280.jpg';
  } else {
    imageUrl = 'https://cdn.pixabay.com/photo/2022/03/06/05/30/clouds-7050884_1280.jpg'; // fallback
  }

  body.style.backgroundImage = `url('${imageUrl}')`;
}
searchButton.addEventListener('click', () => {
  const city = searchInput.value.trim();
  if (city) fetchWeather(city);
});

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const city = searchInput.value.trim();
    if (city) fetchWeather(city);
  }
});

cityList.forEach(cityEl => {
  cityEl.addEventListener('click', () => {
    fetchWeather(cityEl.textContent);
  });
});


fetchWeather('London');



