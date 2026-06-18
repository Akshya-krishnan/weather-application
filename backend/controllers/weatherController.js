import axios from "axios";
import SearchHistory from "../models/SearchHistory.js";

export const getWeather = async (req, res) => {
  try {
    const { city } = req.params;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;

    const response = await axios.get(url);

    await SearchHistory.create({ city });

    res.json({
      city: response.data.name,
      country: response.data.sys.country,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      description:
        response.data.weather[0].description,
    });
  } catch (error) {
  console.error(error.response?.data || error.message);

  res.status(500).json({
    message: "City not found",
    error: error.message,
  });
}
};

export const getHistory = async (req, res) => {
  const history = await SearchHistory.find()
    .sort({ createdAt: -1 })
    .limit(5);

  res.json(history);
};