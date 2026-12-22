import Header from "../components/Header";
import "../style/Darbi.css";
import Map from "../components/Map";
import useWeather from "../hooks/useWeather";
import { useState } from "react";
import cities from "../data/cities";
import CitySearch from "../components/CitySearch";
import useAirQuality from "../hooks/useAirQuality";
import { LineChart , Line , XAxis , YAxis , CartesianGrid , Tooltip , ResponsiveContainer} from "recharts" ;
import ErrorMessage from "../components/ErrorMessage";

function getWeatherDescription(code){
    switch(code){
        case 0: return "clear sky- سماء صافية";
        case 1: return "Mainly clear -صحو غالباً ";
        case 2: return "partly cloudy - غائم جزئياً";
        case 3: return "Overcast -غائم ";
        default: return "Unknow weather - حالة الطقس غير معروفة";
    }
}
export default function App(){
    const [selectedCity,setSelectedCity]=useState(1);
    const activeCity = cities.find((city) =>  city.id === selectedCity);
    const { data , loading , error , retry} = useWeather(
        activeCity.latitude,
        activeCity.longitude
    );

    const {data:airData   , loading:airLoading, error: airError }=useAirQuality(
        activeCity.latitude,
        activeCity.longitude
    );

    // hadi  vraible dyal graph
    const chartData = data?.hourly?.time.map((time,index)=>({
        time : time,
        temperature: data.hourly.temperature_2m[index]
    }));
    
    
    return(
        <div>
            <Header/>
            
            <main className="main-content">
                <section className="hero">
                    <div className="hero-content">
                        <h1>Discover the weather in Morocco</h1>
                        <p>Stay updated with real-time and air quality across Moroccan cities</p>
                    </div>
                    
                </section>
                <section className="weather-card">
                        <h3>
                            <CitySearch setSelectedCity={setSelectedCity} />
                        </h3>

                        {error && (
                            <ErrorMessage message={error} onRetry={retry} />
                        )}

                        <h2>
                            {loading ? "loading..." : `${data?.current?.temperature_2m}°C`}
                        </h2>

                        <p>
                            {getWeatherDescription(data?.current?.weather_code)}
                        </p>
                </section>
                <section className="map-section">
                    <h2>Explore Moroccan Cities</h2>
                    <p>Discover weather conditions across Morocco</p>
                    <Map activeCity={activeCity}/>
                </section>
                <section className="forecast-section">
                    <h2>7-Day Weather Forecast</h2>
                    <div className="forecast-list">
                        {data?.daily?.time.map((day , index)=>(
                            <div key={day}>
                                <p>day: {day}</p>
                                <p>max: {data.daily.temperature_2m_max[index]}</p>  
                                <p>min: {data.daily.temperature_2m_min[index]}</p> 
                                <p>{getWeatherDescription(data.daily.weather_code[index])}</p> 
                                
                            </div>
                        ))}
                    </div>
                </section>
                <section className="chart-section">
                        <h2>Temperature chart</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <XAxis dataKey="time"/>
                                <YAxis/>
                                <CartesianGrid strokeDasharray="3 3"/>
                                <Tooltip />
                                <Line type="monotone"
                                    dataKey="temperature"
                                    />
                            </LineChart>
                        </ResponsiveContainer>
                </section>
                <section className="air-quality-section">
                    {airLoading && <p> loading...</p>}
                    {airError && <p>{airError}</p>}
                    <h3>-PM10:</h3>
                    <h2>{airData?.current?.pm10}μg/m³</h2>

                    <h3>-PM2.5:</h3>
                    <h2>{airData?.current?.pm2_5} μg/m³</h2>

                    <h3>-European AQI:</h3>
                    <h2>{airData?.current?.european_aqi}</h2>
                    <p>Monitor air pollution levels across Moroccan cities</p>
                </section>

            </main>
            
        </div>

    )
}