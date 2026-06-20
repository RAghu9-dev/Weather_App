import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";

export default function InfoBox({ info }) {
  const getWeatherType = () => {
    if (info.humidity > 80) return "rain";
    if (info.temp > 15) return "hot";
    return "cold";
  };

  // Use weather type as seed to keep consistent but varied image per weather type
  const imageURL = `https://picsum.photos/seed/${getWeatherType()}-${Date.now()}/600/400`;

  const weatherIcon =
    info.humidity > 80 ? (
      <ThunderstormIcon className="text-blue-700" />
    ) : info.temp > 15 ? (
      <WbSunnyIcon className="text-yellow-500" />
    ) : (
      <AcUnitIcon className="text-blue-400" />
    );

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card elevation={6} className="!rounded-2xl">
          <CardMedia
            component="img"
            image={imageURL}
            alt="Weather"
            className="h-64 object-cover"
          />
          <CardContent>
            <Typography
              gutterBottom
              variant="h5"
              component="div"
              className="flex items-center gap-2 font-semibold"
            >
              {info.city} {weatherIcon}
            </Typography>

            <div className="space-y-2 text-sm md:text-base">
              <div>
                🌡️ Temperature: <b>{info.temp}&deg;C</b>
              </div>
              <div>
                💧 Humidity: <b>{info.humidity}%</b>
              </div>
              <div>
                🔻 Min Temperature: <b>{info.tempMin}&deg;C</b>
              </div>
              <div>
                🔺 Max Temperature: <b>{info.tempMax}&deg;C</b>
              </div>
              <div>
                🌥️ Weather: <b>{info.weather}</b>, feels like{" "}
                <b>{info.feelsLike}&deg;C</b>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
