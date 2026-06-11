import React, { useEffect, useState } from "react";
import Map, { Marker } from "react-map-gl";
import { FlyToInterpolator } from "@deck.gl/core";
import "mapbox-gl/dist/mapbox-gl.css";

function Mapshow(props) {
  const [viewport, setViewport] = useState({
    latitude: props.lat || 0,
    longitude: props.lon || 0,
    zoom: 10,
  });

  useEffect(() => {
    setViewport((prev) => ({
      ...prev,
      latitude: props.lat,
      longitude: props.lon,
      transitionDuration: "auto",
      transitionInterpolator: new FlyToInterpolator({ speed: 0.1 }),
    }));
  }, [props.lat, props.lon]);

  return (
    <div>
      <Map
        {...viewport}
        style={{ width: "50%", height: "40vh" }}
        mapboxAccessToken="proccess.env.MAP_ACCESS_TOKEN"
        mapStyle="mapbox://styles/izzad/cm73nuim901gi01sdhp936rg1"
      >
        <Marker
          latitude={viewport.latitude}
          longitude={viewport.longitude}
        ></Marker>
      </Map>
    </div>
  );
}

export default Mapshow;
