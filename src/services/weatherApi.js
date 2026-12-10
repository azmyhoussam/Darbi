export async function getWeather(latitude,longitude , signal){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    const response = await fetch(url, { signal });
    
        if(!response.ok) {
            throw new Error("failed to fetch weather data ")
        }

    const data = await response.json();    
    return data;
}