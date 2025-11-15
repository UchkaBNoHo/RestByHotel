"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Leaflet from "leaflet";

let positionIcon;

if (typeof window !== "undefined") {
  positionIcon = new Leaflet.Icon({
    iconUrl: "/mraker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });
}

const HotelMap = () => {
  if (typeof window === "undefined") return null;
  return (
    <MapContainer
      center={[47.9212, 106.9186]}
      zoom={12}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright>OpenStreetMap</a> contributors'
      />
    </MapContainer>
  );
};

export default HotelMap;
