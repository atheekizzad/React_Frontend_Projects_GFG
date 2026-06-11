import React, { useEffect, useState } from "react";
import Mapshow from "./Mapshow";

function Ip() {
  const [findIP, setfindIP] = useState({});
  const [lati, setlati] = useState(6.9271);
  const [longi, setlongi] = useState(79.8612);

  const fetchData = async () => {
    try {
      const response = await fetch("https://get.geojs.io/v1/ip/geo.json");
      if (!response.ok) {
        throw new Error(`${response.status}`);
      } else {
        const data = await response.json();
        setfindIP(data);
        setlati(data.latitude);
        setlongi(data.longitude);
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Mapshow lat={lati} lon={longi} />
      <h3>IP Address :{findIP.ip}</h3>
      <h3>City :{findIP.city}</h3>
      <h3>Region :{findIP.region}</h3>
      <h3>Country :{findIP.country}</h3>
    </div>
  );
}

export default Ip;
