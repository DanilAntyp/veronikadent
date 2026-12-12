import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CLINIC_POS, MAPS_URL } from '../data/clinic'

const pin = L.divIcon({
  className: 'map-pin',
  html: '<span class="map-pin__dot">🦷</span><span class="map-pin__pulse"></span>',
  iconSize: [56, 56],
  iconAnchor: [28, 28],
  popupAnchor: [0, -28],
})

/** Інтерактивна мапа. Завантажується лише в браузері, коли футер наближається до екрана. */
export default function ClinicMap() {
  return (
    <MapContainer center={CLINIC_POS} zoom={16} scrollWheelZoom={false} className="foot__leaflet">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={CLINIC_POS} icon={pin}>
        <Popup>
          <div className="map-pop">
            <strong>Vero.nikadent</strong>
            <span>вул. Відродження 5, Крюківщина</span>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Прокласти маршрут →</a>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  )
}
