// Example: Using Open-Meteo (no API key needed)

const latitude = 40.7128;   // example: New York City
const longitude = -74.0060;
const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

function fetchWeather() {
  console.log("Requesting weather...");
  
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("HTTP error! status: " + response.status);
      }
      return response.json();
    })
    .then(data => {
      console.log("Received weather data:");
      console.log(data);

      const cw = data.current_weather;
      console.log(`Temperature: ${cw.temperature} °C`);
      console.log(`Wind Speed: ${cw.windspeed} m/s`);
      console.log(`Weather Code: ${cw.weathercode}`);
    })
    .catch(error => {
      console.error("Fetch error:", error);
    });
}

fetchWeather();
