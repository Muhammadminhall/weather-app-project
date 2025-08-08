const temprature = document.querySelector(".temprature");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const pressure = document.querySelector(".pressure");
const cityName = document.querySelector(".city");
const weather = document.querySelector(".weather");
const date = document.querySelector(".date");
const weatherIcon = document.querySelector(".icon");
const searchInput = document.querySelector(".search");
const minTemp = document.querySelector(".minTemp");
const maxTemp = document.querySelector(".max-temp");
const tempBox = document.querySelector(".tempBox");

searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    const cityValue = searchInput.value.trim();
    if (cityValue) {
      getWeather(cityValue);
    }
  }
});
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=lahore&appid=1391caae00162bba1e8a31c476b53f49`;

const getWeather = async (cityValueName) => {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityValueName}&appid=1391caae00162bba1e8a31c476b53f49`;
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    // console.log(data);
    const { name: city, main, sys, weather: weatherData, wind: air } = data;

    cityName.innerHTML = `${city}, ${sys.country}`;
    newdate = new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    date.innerHTML = `${newdate}`;
    weather.innerHTML = `<img src="https://openweathermap.org/img/wn/${weatherData[0].icon}.png" 
    alt="${weatherData[0].description}" class="w-10 h-10">`;
    temprature.innerHTML = `${main.temp}&#176`;
    minTemp.innerHTML = `Max:${main.temp_max}&#176`;
    maxTemp.innerHTML = `Min:${main.temp_min}&#176`;
    tempBox.innerHTML = `${main.temp}&#176`;
    humidity.innerHTML = `${main.humidity}%`;
    wind.innerHTML = `${air.speed}m/s`;
    pressure.innerHTML = `${main.pressure}hpa`;
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
};
getWeather("islamabad");
