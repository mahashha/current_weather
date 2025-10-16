const API_KEY = "2ac6800b13b31fb32f90729744326b20"; 
const API_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&lang=ru";

const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const weatherResult = document.getElementById('weatherResult');
const footer = document.getElementById('footer');

async function checkWeather(city) {
    try {
        const response = await fetch(API_URL + "&q=" + city + "&appid=" + API_KEY);
        
        if (!response.ok) {
            if (response.status === 404) {
                weatherResult.innerHTML = '<p class="error">Город не найден</p>';
            } else {
                weatherResult.innerHTML = '<p class="error">Ошибка сервера</p>';
            }
            weatherResult.style.display = 'block';
            footer.style.display = 'block';
            return;
        }

        const data = await response.json();

        weatherResult.innerHTML = 
            '<div class="weather-content">' +
            '<img src="http://openweathermap.org/img/wn/' + data.weather[0].icon + '@2x.png" alt="' + data.weather[0].description + '">' +
            '<h2>' + data.name + ', ' + data.sys.country + '</h2>' +
            '<p class="temp">' + Math.round(data.main.temp) + '°C</p>' +
            '<p>Ощущается: ' + Math.round(data.main.feels_like) + '°C</p>' +
            '<p>' + data.weather[0].description + '</p>' +
            '<p>Влажность: ' + data.main.humidity + '%</p>' +
            '<p>Ветер: ' + data.wind.speed + ' м/с</p>' +
            '</div>';
        
        weatherResult.style.display = 'block';
        footer.style.display = 'block';
    } catch (error) {
        weatherResult.innerHTML = '<p class="error">Ошибка подключения</p>';
        weatherResult.style.display = 'block';
        footer.style.display = 'block';
    }
}

searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        checkWeather(city);
    } else {
        weatherResult.innerHTML = '<p class="error">Введите город</p>';
        weatherResult.style.display = 'block';
        footer.style.display = 'block';
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            checkWeather(city);
        } else {
            weatherResult.innerHTML = '<p class="error">Введите город</p>';
            weatherResult.style.display = 'block';
            footer.style.display = 'block';
        }
    }
});