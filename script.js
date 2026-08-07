// для каждой кнопки
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperatureс');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weather-icon');
const windSpeedCurrent = document.getElementById('wind-speed-current');
const humidityCurrent = document.getElementById('humidity-current');

//const apiKey 
async function getWeather(city) {
    // ссылка для запроса
    //units = metric типо погоду пришлет в кельвинах
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city},&APPID=${apikey}&units=metric&lang=ru`;
    
    try {
        // отправляем запрос 
        const response = await fetch(url);
        // переводим ответ
        const data = await response.json();
        // console.log("Код иконки:", data.weather[0].icon);
// https://openweathermap.org/img/wn/  +  КОД  +  @2x  +  .png
//  базовая папка               04d    размер  формат
        if (data.cod === "404") {
            alert("Город не найден, проверьте название");
            return;
        }

        //подставляем данные на сайт 
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.alt = data.weather[0].description;
        // cityName.textContent = data.name;
        const te = Math.round(data.main.temp);
        if (te > 0) {
            temperature.textContent = '+' + te + '°C';
        } else {
            temperature.textContent = '-' + te + '°C';
        }
        windSpeedCurrent.textContent = data.wind.speed + 'м/с';
        humidityCurrent.textContent = data.main.humidity + '%';
        description.textContent = data.weather[0].description;
    } catch (error) {
        console.log("Ошибка:", error);
    }
}
// кнопка поиска
searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        getWeather(city); //запускаем поиск погоды
    } else {
        alert("Введите название города");
    }
});
// при загрузке страницы сразу показать погоду в москве
// window.addEventListener('DOMContentLoaded', () => {
//     getWeather('Moscow');
// });
window.addEventListener('DOMContentLoaded', () => {
    const lastCity = localStorage.getItem('lastCity') || 'Moscow';
    cityInput.value = lastCity;
    getWeather(lastCity);
});
// при поиске сохраняем город
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        localStorage.setItem('lastCity', city);
        getWeather(city);
    } else {
        alert("Введите название города");
    }
});
//клик по кнопке enter
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});