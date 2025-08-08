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

// const apiKey = "1391caae00162bba1e8a31c476b53f49";
const getWeather = async (cityNameValue) => {
  // const apiKey = "1391caae00162bba1e8a31c476b53f49";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityNameValue}&appid=1391caae00162bba1e8a31c476b53f49`;
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    const { main, name, weather: weatherData, wind: windData, sys } = data;
    cityName.innerHTML = `${name}, ${sys.country}`;
    date.innerHTML = new Date().toLocaleString("en-US", {
      weekday: "short",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    // weather.textContent = weather[0].main;
    temprature.innerHTML = `${main.temp}&#176`;
    minTemp.textContent = `Min: ${main.temp_min}&#176`;
    maxTemp.textContent = `Max: ${main.temp_max}&#176`;
    tempBox.innerHTML = `${main.temp}&#176`;
    humidity.textContent = `${main.humidity}%`;
    wind.innerHTML = `${windData.speed} m/s`;
    pressure.textContent = `${main.pressure} hpa`;
    weather.innerHTML = `<img src="https://openweathermap.org/img/wn/${weatherData[0].icon}.png" 
alt="${weatherData[0].description}" class="w-10 h-10">`;
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
};

getWeather("islamabad");
