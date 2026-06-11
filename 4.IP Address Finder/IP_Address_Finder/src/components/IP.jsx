import React, { useEffect, useState } from "react";
import Maps from "./Maps";
import "./IP.css";

function IP() {
  const [ipDetails, setIPDetails] = useState({});
  const [lat, setLat] = useState(7.9731);
  const [lon, setLon] = useState(80.7718);

  useEffect(() => {
    async function fetchdata() {
      try {
        const response = await fetch("https://ipapi.co/json/");
        if (!response.ok) {
          throw new Error(`${response.status}`);
        }
        const data = await response.json();
        setIPDetails(data);
        setLat(data.latitude);
        setLon(data.longitude);
      } catch (err) {
        console.log(err.message);
      }
    }
    fetchdata();
  }, []);
  async function UpdateLocation(lati, longi) {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lati}&lon=${longi}&format=json`
      );
      if (!response.ok) {
        throw new Error(`${response.status}`);
      }
      const data = await response.json();
      setIPDetails((prev) => ({
        ...prev,
        city:
          data.address.city ||
          data.address.town ||
          data.address.village ||
          "Unknown",
        region: data.address.state || "Unknown",
        country_name: data.address.country || "Unknown",
      }));
      setLat(lati);
      setLon(longi);
    } catch (err) {
      console.log(err.message);
    }
  }

  return (
    <div className="ip-container">
      <h1 className="title">IP Adress Finder</h1>
      <div className="card">
        <h4>IPV4 Address</h4>
        <p>{ipDetails.ip}</p>
        <h4>Location</h4>
        <p>
          {ipDetails.city},{ipDetails.region},{ipDetails.country_name}
        </p>
        <h4>ISP</h4>
        <p>{ipDetails.org}</p>
      </div>
      <div className="map-container">
        {" "}
        <Maps lat={lat} lon={lon} newLocation={UpdateLocation}></Maps>
      </div>
    </div>
  );
}

export default IP;
