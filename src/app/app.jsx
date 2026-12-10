import Header from "../components/Header";
import "../style/Hero.css";
import Map from "../components/Map";
export default function App(){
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
                        <h3>Casablanca</h3>
                        <h2>24°C</h2>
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