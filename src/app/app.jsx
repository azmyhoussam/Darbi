import Header from "../components/Header";
import "../style/Hero.css";
import Map from "../components/Map";
import useWeather from "../hooks/useWeather";
import { useState } from "react";
import cities from "../data/cities";
import CitySearch from "../components/CitySearch";


export default function App(){
    const [selectedCity,setSelectedCity]=useState(1);
    const activeCity = cities.find((city) =>  city.id === selectedCity);
    const { data , loading , error } = useWeather(
        activeCity.latitude,
        activeCity.longitude
    );
    
    
    
    return(
        <div>
            <Header/>
            
            <main className="main-content">
                <section className="hero">
                    <div className="hero-content">
                        <h1>Discover the weather in Morocco</h1>
                        <p>Stay updated with real-time and air quality across Moroccan cities</p>
                    </div>
                    <div className="weather-card">
                        <h3><CitySearch setSelectedCity={setSelectedCity}/></h3>
                        <h2>
                            {loading
                                    ?"loading..."
                                    : `${data?.current?.temperature_2m}°C`}
                        </h2>
                        <p>Partly Cloud</p>
                    </div>

                </section>
                <section className="map-section">
                    <h2>Explore Moroccan Cities</h2>
                    <p>Discover weather conditions across Morocco</p>
                    <Map/>
                </section>
                <section className="forecast-section">
                    <h2>7-Day Weather Forecast</h2>
                    <p>
                        Weather forecast for the next 7 days
                    </p>
                </section>
                <section className="air-quality-section">
                    <h2>Air Quality in morocco</h2>
                    <p>Monitor air pollution levels across Moroccan cities</p>
                </section>
            </main>
            
        </div>

    )
}