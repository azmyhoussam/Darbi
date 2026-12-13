import { getWeather } from "../services/weatherApi";
import { useState, useEffect } from "react";

export default function useWeather(latitude, longitude) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [retryCount ,setRetryCount] = useState(0)
    function retry (){
        setRetryCount(prev => prev +1)
    }
    useEffect(() => {
        const controller = new AbortController();

        async function loadWeather() {
            setLoading(true);
            setError(null);

            try {
                const result = await getWeather(
                    latitude,
                    longitude,
                    controller.signal
                );

                setData(result);

            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadWeather();

        return () => {
            controller.abort();
        };

    }, [latitude, longitude , retryCount]);

    return { data, loading, error , retry };
}