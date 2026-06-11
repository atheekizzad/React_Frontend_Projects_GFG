import React, { useEffect, useState } from "react";
import Map, { Marker } from "react-map-gl";
import styled from "styled-components";
import { RiUserLocationFill } from "react-icons/ri";
import "mapbox-gl/dist/mapbox-gl.css";

const Div = styled.div`
  width: 100%;
  height: 80vh; /* Full screen height */
  position: relative;
`;

function Maps(props) {
  const [viewport, setViewport] = useState({
    latitude: props.lat,
    longitude: props.lon,
    zoom: 10,
    width: "100%",
    height: "100%",
  });
  const [markerposition, setMarkerposition] = useState({
    latitude: props.lat,
    longitude: props.lon,
  });

  useEffect(() => {
    setViewport((prev) => ({
      ...prev,
      latitude: props.lat,
      longitude: props.lon,
    }));
    setMarkerposition({
      latitude: props.lat,
      longitude: props.lon,
    });
  }, [props.lat, props.lon]);
  const handleMove = (e) => {
    setViewport((prev) => ({
      ...prev,
      latitude: e.viewState.latitude,
      longitude: e.viewState.longitude,
      zoom: e.viewState.zoom,
    }));
  };
  return (
    <Div>
      <Map
        {...viewport}
        mapboxAccessToken="process.env.MAP_ACCESS_TOKEN"
        mapStyle="mapbox://styles/mapbox/streets-v11"
        onMove={handleMove}
      >
        <Marker
          latitude={markerposition.latitude}
          longitude={markerposition.longitude}
          draggable
          onDragEnd={(e) => {
            const lati = e.lngLat.lat;
            const longi = e.lngLat.lng;
            setMarkerposition({
              latitude: lati,
              longitude: longi,
            });
            setViewport((prev) => ({
              ...prev,
              latitude: lati,
              longitude: longi,
            }));
            props.newLocation(lati, longi);
          }}
        >
          <RiUserLocationFill size="30px" color="red" />
        </Marker>
      </Map>
    </Div>
  );
}

export default Maps;
