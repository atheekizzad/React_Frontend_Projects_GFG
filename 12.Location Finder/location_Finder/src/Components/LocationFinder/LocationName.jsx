import React, { useState } from "react";
import Mapshow from "./Mapshow";

function LocationName(props) {
  const [lat, setLat] = useState(6.9271);
  const [lon, setLon] = useState(79.8612);
  const [city, setCity] = useState("Colombo");

  const handleChange = (e) => {
    const a = e.target.value;
    setCity(a);
  };

  const handleClick = () => {
    fetchLocation();
  };

  const fetchLocation = async () => {
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${city}.json?access_token=${" proccess.env.MAP_ACCESS_TOKEN"}`,
      );
      if (!response.ok) {
        throw new Error();
      } else {
        const data = await response.json();
        setLon(data.features[0].geometry.coordinates[0]);
        setLat(data.features[0].geometry.coordinates[1]);
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div>
      <label htmlFor="place">Enter the City</label>
      <input type="text" id="place" onChange={handleChange} />
      <button onClick={handleClick}>Get the location</button>
      <Mapshow lat={lat} lon={lon} />
    </div>
  );
}

export default LocationName;
