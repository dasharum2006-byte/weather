// для каждой кнопки
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');

//const apiKey 
async function getWeather(city) {
    // ссылка для запроса
    //units = metric типо погоду пришлет в кельвинах
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city},&APPID=${apikey}`;
    
    try {
        // отправляем запрос 
        const response = await fetch(url);
        // переводим ответ
        const data = await response.json();

        if (data.cod === "404") {
            alert("Город не найден, проверьте название");
            return;
        }
        //подставляем данные на сайт 
        cityName.textContent = data.name;
        temperature.textContent = (data.main.temp);
        description.textContent = data.weather[0].description;
    } catch (error) {
        console.log("Ошибка:", error);
    }
}
// кнопка поиска
searchBtn.addEventListener('click', () => {
    const city = cityInput();
    if (city) {
        getWeather(city); //запускаем поиск погоды
    } else {
        alert("Введите название города");
    }
});