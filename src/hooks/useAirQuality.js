import  getAirQuality from "../services/airQualityApi";
import { useState , useEffect } from "react";
export default function useAirQuality(latitude,longitude){
    const [data , setData] = useState(null);
    const [loading , setLoading]=useState(true);
    const [error , setError ]=useState(null);
    useEffect(()=> {
        async function jibdata(){
            
            setLoading(true);
            setError(null);


            try{
                const result = await getAirQuality(latitude,longitude);
                setData(result); 
            }catch(error){
                setError("Failed to load air quality data")
            }finally{
                setLoading(false)
            }
        }
        jibdata();
    },[latitude,longitude])
     return{data,loading, error};
}