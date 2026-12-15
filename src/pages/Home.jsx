import { useState, useEffect } from 'react';

const CITIES = [
  { name: 'Kathmandu', lat: 27.7172, lon: 85.3240 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'London', lat: 51.5072, lon: -0.1276 },
  { name: 'New York', lat: 40.7128, lon: -74.0060 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 }
];

function getConditionText(code) {
  if (code === 0) return 'Clear Sky';
  if ([1, 2, 3].includes(code)) return 'Cloudy';
  if ([45, 48].includes(code)) return 'Foggy';
  if ([51, 53, 55, 61, 63, 65].includes(code)) return 'Rainy';
  if ([71, 73, 75, 77].includes(code)) return 'Snowy';
  if ([80, 81, 82].includes(code)) return 'Rain Showers';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Unknown';
}

function Home() {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getWeather() {
      setLoading(true);
      setError('');

      try {
        const url =
          `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('Weather information unavailable');
        }

        const data = await response.json();
        setWeather(data.current);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getWeather();
  }, [selectedCity]);

  return (
    <div className="weather-page">
      <h1>Weather Dashboard</h1>
      <p>Check the current weather around the world.</p>

      <div className="city-selector">
        <label>Select City: </label>

        <select
          value={selectedCity.name}
          onChange={(e) => {
            const city = CITIES.find(
              c => c.name === e.target.value
            );
            setSelectedCity(city);
          }}
        >
          {CITIES.map(city => (
            <option key={city.name} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && weather && (
        <div className="weather-card">
          <h2>{selectedCity.name}</h2>

          <div className="weather-icon">🌤️</div>

          <h1>{weather.temperature_2m}°C</h1>

          <h3>
            {getConditionText(weather.weather_code)}
          </h3>

          <div className="weather-details">
            <div>
              <h3>💧 Humidity</h3>
              <p>{weather.relative_humidity_2m}%</p>
            </div>

            <div>
              <h3>🌡️ Temperature</h3>
              <p>{weather.temperature_2m}°C</p>
            </div>
          </div>

          <p>
            Last updated: {weather.time}
          </p>
        </div>
      )}
    </div>
  );
}

export default Home;