
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BsCloud } from "react-icons/bs";
import { FaLocationArrow, FaWind } from "react-icons/fa";
import { BiSearch } from "react-icons/bi";
import { fetchForecastByCity } from "../redux/weather";

function Weather() {
    const [city, setCity] = useState("Delhi,India");
    const [inputValue, setInputValue] = useState("");
    const dispatch = useDispatch();
    const forecast = useSelector((state) => state.weather.forecast);
    const status = useSelector((state) => state.weather.status);
    const error = useSelector((state) => state.weather.error);

    useEffect(() => {
        dispatch(fetchForecastByCity(city));
    }, [dispatch, city]);

    const handleSearch = () => {
        if (inputValue.trim() !== "") {
            setCity(inputValue);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const forecastHours = forecast?.forecast?.forecastday?.[0]?.hour?.slice(0, 10) || [];

    return (
        <div className="weather container">
            <div className="main-section">
                <div className="weather-info">
                    <div className="location">
                        <h3>
                            {forecast?.location?.name || "Weather"}
                        </h3>
                    </div>
                    <div className="condition">
                        <h1>
                            Overcast
                        </h1>
                    </div>
                </div>
                <div className="weather-hours">
                    {status === "loading" && <p>Loading hourly forecast...</p>}
                    {error && <p style={{ color: "red" }}>Error: {error}</p>}
                    {forecastHours.length > 0 && forecastHours.map((hour, index) => {
                        const time = new Date(hour.time).toLocaleTimeString("en-GB", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                        });
                        return (
                            <div className="hour-card" key={index}>
                                <div className="hour-time">
                                    <p>{time}</p>
                                </div>
                                <div className="hour-condition">
                                    <img src={hour.condition.icon} alt={hour.condition.text || "weather icon"} />
                                </div>
                                <div className="hour-temp">
                                    <h2>{Math.ceil(hour.temp_c)}°C</h2>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="side-section">
                <div className="search-box">
                    <label htmlFor="city-input" style={{ display: "none" }}>Search City</label>
                    <FaLocationArrow className="icon" />
                    <input
                        id="city-input"
                        type="text"
                        placeholder={forecast?.location?.name || "Search city"}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        aria-label="Search city"
                    />
                    <button
                        className="search-btn"
                        onClick={handleSearch}
                        aria-label="Search"
                        type="button"
                    >
                        <BiSearch className="icon" />
                    </button>
                </div>


                <div className="temp-info">
                    <h1>{forecast?.current?.temp_c !== undefined ? Math.ceil(forecast.current.temp_c) + "°C" : "--"}</h1>
                    <p>
                        <FaWind /> {forecast?.current?.wind_dir || "-"} {forecast?.current?.wind_kph || "-"} km/h
                    </p>
                </div>



                <div className="forecast-days">
                    <h1 className="forecast-heading">The next days forecast</h1>
                    {status === "loading" && <p>Loading daily forecast...</p>}
                    {error && <p style={{ color: "red" }}>Error: {error}</p>}
                    {forecast?.forecast?.forecastday?.map((item, index) => {
                        const forecastDate = new Date(item.date).toLocaleDateString("en-GB", {
                            weekday: "long",
                            day: "2-digit",
                            month: "long"
                        });
                        return (
                            <div className="forecast-item" key={index}>
                                <div className="forecast-details">
                                    <div className="forecast-icons">
                                        <img src={item.day.condition.icon} alt={item.day.condition.text || "forecast icon"} />
                                    </div>
                                    <div className="details">
                                        <h2>{forecastDate}</h2>
                                        <p>{item.day.condition.text}</p>
                                    </div>
                                </div>
                                <div className="forcast-temp">
                                    <div className="temp-display">
                                        <h2>{Math.ceil(item.day.maxtemp_c)}°C</h2>
                                        <h2>{Math.ceil(item.day.mintemp_c)}°C</h2>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default Weather;