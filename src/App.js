import React, { useState } from 'react';

import { fetchWeather, fetchForecast } from './api/weatherApi';
import './App.css';

const App = () => {
    const [query, setQuery] = useState('');
    const [weather, setWeather] = useState({});
    const [forecast, setForecast] = useState([]);
    
    const search = async (e) => {
        if(e.key === 'Enter') {
            const data = await fetchWeather(query);
            setWeather(data);
            const forecastData = await fetchForecast(query);
            setForecast(forecastData.list || []);
            setQuery('');
        }
    }

    return (
        <div className="main-container">
            <input
                type="text"
                className="search"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={search}
            />
            {weather.main && (
                <div className="city">
                    <h2 className="city-name">
                        <span>{weather.name}</span>
                        <sup>{weather.sys.country}</sup>
                    </h2>
                    <div className="city-temp">
                        {Math.round(weather.main.temp)}
                        <sup>&deg;C</sup>
                    </div>
                    <div className="info">
                        <img
                            className="city-icon"
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                            alt={weather.weather[0].description}
                        />
                        <p>{weather.weather[0].description}</p>
                    </div>
                </div>
            )}
            {/* Dự báo ngắn hạn */}
            {forecast.length > 0 && (
                <div className="forecast">
                    <h3>Dự báo ngắn hạn</h3>
                    <div className="forecast-list">
                        {forecast.map((item, idx) => (
                            <div key={idx} className="forecast-item">
                                <div>{item.dt_txt}</div>
                                <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt={item.weather[0].description} />
                                <div>{Math.round(item.main.temp)}&deg;C</div>
                                <div>{item.weather[0].description}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;