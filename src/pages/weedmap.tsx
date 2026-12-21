import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';


function WeedMap() {
    return (
        <div>
            <MapContainer 
                center={[-35.2809, 149.1300]}
                zoom={12}
                style={{height: '550px', width: '100%'}}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker position={[-35.2809, 149.1300]}>
                    <Popup>
                        A sample weed report location.
                    </Popup>
                </Marker>


            </MapContainer>
        </div>
    )
}
export default WeedMap;
