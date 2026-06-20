import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "8ccbdd1a783e07265865197f43ec4746";

  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const getWeatherInfo = async () => {
    try {
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      const jsonResponse = await response.json();

      if (!response.ok || !jsonResponse.main) throw new Error("Invalid city");

      const result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      return result;
    } catch (err) {
      throw err;
    }
  };

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const newInfo = await getWeatherInfo();
      updateInfo(newInfo);
      setError(false);
      setCity("");
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md">
      <form
        onSubmit={handleSubmit}
        className="flex gap-4 flex-wrap justify-center w-full"
      >
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
          sx={{
            flexGrow: 1,
            minWidth: 0,
            "& .MuiOutlinedInput-root": {
              borderRadius: "0.75rem",
              "& fieldset": {
                borderColor: "#7c3aed", // violet-700
              },
              "&:hover fieldset": {
                borderColor: "#6d28d9", // violet-800
              },
              "&.Mui-focused fieldset": {
                borderColor: "#5b21b6", // violet-900
                borderWidth: 2,
              },
            },
          }}
        />
        <Button
          variant="contained"
          type="submit"
          className="!bg-violet-800 hover:!bg-violet-900 text-white rounded-lg px-6"
          sx={{ minWidth: "120px" }}
        >
          Search
        </Button>
      </form>
      {error && (
        <p className="text-red-600 text-lg font-medium">
          No such result found!
        </p>
      )}
    </div>
  );
}
