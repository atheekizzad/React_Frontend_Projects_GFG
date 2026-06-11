import React, { useEffect, useState } from "react";
import Mapshow from "./Mapshow";

function LocationTracker() {
  const [details, setDetails] = useState({});

  const tracker = async (x, y) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${x}&lon=${y}&format=json`
      );
      if (!response.ok) {
        throw new Error();
      } else {
        const data = await response.json();
        setDetails(data);
        console.log(data);
      }
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    tracker(6.9, 79.9);
  }, []);
  return (
    <div>
      <Mapshow lat={6.9} lon={79.9} newLocation={tracker} />
      <h3>{details?.address?.city}</h3>
      <h3>{details.lat}</h3>
      <h3>{details.lon}</h3>
      <h3>{details?.address?.country}</h3>
    </div>
  );
}

export default LocationTracker;
