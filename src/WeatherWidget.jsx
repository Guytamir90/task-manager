import { useEffect, useState } from "react";
import styled from "styled-components";

const WidgetCard = styled.div`
  background: white;
  padding: 10px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 200px;
  border: 1px solid #f0f0f0;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

const Title = styled.h3`
  margin: 0 0 10px 0;
  font-size: 0.9rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const TempDisplay = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin: 5px 0;

  color: ${(props) =>
    props.temp > 25 ? "#ff8c00" : props.temp < 15 ? "#00bfff" : "#333"};
`;

const CitySelect = styled.select`
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ddd;
  background-color: #fafafa;
  color: #444;
  cursor: pointer;
  outline: none;
  transition: all 0.2s;

  &:hover {
    border-color: #764ba2;
  }
`;

const LoadingText = styled.p`
  font-size: 0.9rem;
  color: #aaa;
  font-style: italic;
`;

const cities = {
  Jerusalem: { lat: 31.7683, lon: 35.2137, name: "Jerusalem" },
  TelAviv: { lat: 32.0853, lon: 34.7818, name: "Tel Aviv" },
  Haifa: { lat: 32.8191, lon: 34.9983, name: "Haifa" },
  Eilat: { lat: 29.5577, lon: 34.9519, name: "Eilat" },
};

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [selectedCity, setSelectedCity] = useState(
    localStorage.getItem("userCity") || "Jerusalem",
  );

  useEffect(() => {
    const { lat, lon } = cities[selectedCity];
    const openMeteoURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&timezone=auto`;
    setWeather(null);

    fetch(openMeteoURL)
      .then((res) => res.json())
      .then((data) => setWeather(data.current.temperature_2m))
      .catch((err) => console.error("Error fetching weather:", err));
  }, [selectedCity]);

  const handleCityChange = (e) => {
    const newCity = e.target.value;
    setSelectedCity(newCity);
    localStorage.setItem("userCity", newCity);
  };

  return (
    <WidgetCard>
      <Title>Current Weather</Title>

      <CitySelect value={selectedCity} onChange={handleCityChange}>
        {Object.keys(cities).map((key) => (
          <option key={key} value={key}>
            {cities[key].name}
          </option>
        ))}
      </CitySelect>

      {weather !== null ? (
        <TempDisplay temp={weather}>{weather}°C</TempDisplay>
      ) : (
        <LoadingText>Updating...</LoadingText>
      )}
    </WidgetCard>
  );
};

export default WeatherWidget;
