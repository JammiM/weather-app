import { useEffect, useState } from "react";

type WeatherResponse = {
  current_weather: {
    temperature: number;
  };
};

function App() {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [city, setCity] = useState("");
  const [error, setError] = useState<string>("");
  const [cityName, setCityName] = useState("");

  function searchForCityLocation() {
    if (city == "") return;

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
      .then((response) => {
        return response.json();
      })
      .then((cityDataJson) => {
        if (!cityDataJson.results) {
          setError("City not found");

          return;
        }
        setError("");

        const { latitude, longitude, name } = cityDataJson.results[0];

        setCityName(name);
        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
        )
          .then((weatRes) => weatRes.json())
          .then((data: WeatherResponse) => {
            setTemperature(data.current_weather.temperature);
          });
      })
      .catch(() => {
        setError("Something went wrong. Try again");
      });
  }

  return (
    <>
      <input
        type="text"
        name=""
        value={city}
        id=""
        onChange={(e) => setCity(e.target.value)}
      />

      <button type="button" onClick={searchForCityLocation}>
        Search
      </button>

      <div>
        {/* <p></p> */}
        {/* {temperature === null ? (
          <p>Loading...</p>
        ) : (
          <p>
            The temperature in {cityName} is {temperature}°C
          </p>
        )} */}

        {temperature !== null && (
          <p>
            The temperature in {cityName} is {temperature}°C
          </p>
        )}
      </div>
      {error && <p>{error}</p>}
    </>
  );
}

export default App;
