
    async function getWeather() {
      const cityInput = document.getElementById("cityInput");
      const city = cityInput.value.trim() || "London";
      const API_KEY = "d347dfb1a00b4f86add45435242510";

      try {
        const response = await axios.get(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
        );
        const data = response.data;

        document.getElementById("conditionImg").src = `https:${data.current.condition.icon}`;
        document.getElementById("temp").textContent = `${data.current.temp_c}°C`;
        document.getElementById("location").textContent = `Location: ${data.location.name}, ${data.location.region}, ${data.location.country}`;
        document.getElementById("fahrenheit").textContent = `Fahrenheit: ${data.current.temp_f}°F`;
        document.getElementById("feelslike").textContent = `Feels like: ${data.current.feelslike_c}°C`;
        document.getElementById("humidity").textContent = `Humidity: ${data.current.humidity}%`;
        document.getElementById("visibility").textContent = `Visibility: ${data.current.vis_km}km`;
        document.getElementById("windspeed").textContent = `Wind Speed: ${data.current.wind_kph}kp/h`;

        // Clear input 
        cityInput.value = "";
      } catch (error) {
        console.error("Error fetching weather:", error);
        alert("Could not fetch weather data. Please check the city name or your internet connection.");
      }
    }

    // Enter key
    document.getElementById("cityInput").addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        getWeather();
      }
    });
    getWeather();
  
  