import React, { useEffect, useState } from "react";
import Map, { Marker } from "react-map-gl";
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
    }));
  }, [props.lat, props.lon]);

  const handleMove = (e) => {
    const viewState = e.viewState;
    setViewport((prev) => ({
      ...prev,
      latitude: viewState.latitude,
      longitude: viewState.longitude,
      zoom: viewState.zoom,
    }));
  };

  const handleDragend = (e) => {
    const lngLat = e.lngLat;
    setViewport((prev) => ({
      ...prev,
      latitude: lngLat.lat,
      longitude: lngLat.lng,
    }));
    props.newLocation(lngLat.lat, lngLat.lng);
  };
  if (isNaN(viewport.latitude) || isNaN(viewport.longitude)) {
    return <h3>Loading map...</h3>;
  }
  return (
    <div>
      <Map
        {...viewport}
        style={{ width: "50%", height: "40vh" }}
        mapboxAccessToken="proccess.env.MAP_ACCESS_TOKEN"
        mapStyle="mapbox://styles/izzad/cm73nuim901gi01sdhp936rg1"
        onMove={handleMove}
      >
        <Marker
          latitude={viewport.latitude}
          longitude={viewport.longitude}
          draggable
          onDragEnd={handleDragend}
        ></Marker>
      </Map>
    </div>
  );
}

export default Mapshow;
