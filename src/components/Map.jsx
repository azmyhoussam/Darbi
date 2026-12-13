import {MapContainer , TileLayer ,Marker, Popup, useMap , CircleMarker ,Tooltip} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import cities from "../data/cities";
import "../style/Map.css";
import { useEffect } from "react";
import { marker } from "leaflet";


function ChangeMapView({activeCity}){
    const map = useMap();
    useEffect(()=>{
        map.setView([activeCity.latitude,activeCity.longitude],11)
    },[activeCity , map]);
    return null;
}
export default function Map({activeCity}){
    return(
        <MapContainer 
            center={[activeCity.latitude , activeCity.longitude]}
            zoom={11}
            className="darbi-map"
        >


            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
            />

            <ChangeMapView activeCity={activeCity}/>

            {cities.map((city) => (

                city.id === activeCity.id ?(
                    <CircleMarker key={city.id} center={[city.latitude , city.longitude]}
                        pathOptions={{color:"#1565C0", fillColor: "#1565C0"}} >
                        <Tooltip permanent direction="top">{city.name}</Tooltip>
                    </CircleMarker>
                ):(
                    <marker>
                    <CircleMarker key={city.id} center={[city.latitude , city.longitude]}
                        pathOptions={{color:"red"}} >
                        <Tooltip>{city.name}</Tooltip>
                    </CircleMarker>
                    </marker>
                )
               
            ))}
            
        </MapContainer>
    )
}