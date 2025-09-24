import axios from 'axios';

const CURRENT_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
const API_KEY = 'f33a484cf794d08d0148764789aaba32';

export const fetchWeather = async (query) => {
    const { data } = await axios.get(CURRENT_URL, {
        params: {
            q: query,
            units: 'metric',
            APPID: API_KEY,
        }
    });
    return data;
};

export const fetchForecast = async (query) => {
    const { data } = await axios.get(FORECAST_URL, {
        params: {
            q: query,
            units: 'metric',
            cnt: 5, // lấy 5 mốc dự báo ngắn hạn (3h/mốc)
            APPID: API_KEY,
        }
    });
    return data;
};
