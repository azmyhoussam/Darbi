import {MapContainer , TileLayer ,Marker, Popup} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import cities from "../data/cities";
import "../style/Map.css";
export default function Map(){
    return(
        <MapContainer 
            center={[31.7917 , -7.0926]}
            zoom={5}
            className="darbi-map"
        >


            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
            />



            {cities.map((city) => (
                <Marker
                    key={city.id}
                    position={[city.latitude , city.longitude]}
                >
                    <Popup>
                        {city.name}
                    </Popup>
                </Marker>
            ))}
            
        </MapContainer>
    )
}