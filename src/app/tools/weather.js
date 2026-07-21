export async function getWeather(city) {
  console.log("Fetching weather for:", city);

  return {
    city,
    temperature: 35,
    humidity: 60,
    windSpeed: 12,
    condition: "Sunny",
  };
}