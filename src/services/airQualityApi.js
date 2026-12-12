export default async function getAirQuality(latitude, longitude){
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&hourly=pm10,pm2_5,european_aqi&current=pm10,pm2_5,european_aqi&timezone=auto`;
    const response = await fetch(url)
        if(!response.ok){
            throw new Error("failed to fetch air quality data!");
            
        }
    const data = await response.json()
    return data 
}