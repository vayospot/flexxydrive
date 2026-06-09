import { Colors } from "../constants/Colors";

export const darkMapStyle = [
  {
    elementType: "geometry",
    stylers: [{ color: Colors.mapLand }],
  },
  {
    elementType: "labels.text.stroke",
    stylers: [{ color: Colors.mapLand }, { weight: 2 }],
  },
  {
    elementType: "labels.text.fill",
    stylers: [{ color: Colors.mapTextSecondary }],
  },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "poi.business", stylers: [{ visibility: "off" }] },
  { featureType: "poi.government", stylers: [{ visibility: "off" }] },
  { featureType: "poi.medical", stylers: [{ visibility: "off" }] },
  { featureType: "poi.place_of_worship", stylers: [{ visibility: "off" }] },
  { featureType: "poi.school", stylers: [{ visibility: "off" }] },
  { featureType: "poi.sports_complex", stylers: [{ visibility: "off" }] },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: Colors.mapPark }],
  },
  {
    featureType: "poi.park",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.neighborhood",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.land_parcel",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "locality",
    elementType: "labels.text.fill",
    stylers: [{ color: Colors.mapTextPrimary }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: Colors.mapRoad }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: Colors.mapRoadBorder }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: Colors.mapTextSecondary }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: Colors.mapHighway }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: Colors.mapRoadBorder }],
  },
  {
    featureType: "road.highway.controlled_access",
    elementType: "geometry",
    stylers: [{ color: "#6A7A8E" }],
  },
  {
    featureType: "road.highway.controlled_access",
    elementType: "geometry.stroke",
    stylers: [{ color: Colors.mapRoadBorder }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: Colors.mapWater }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: Colors.mapTextTertiary }],
  },
  { featureType: "transit", stylers: [{ visibility: "simplified" }] },
  {
    featureType: "transit.line",
    elementType: "geometry",
    stylers: [{ color: "#2D3748" }],
  },
  { featureType: "transit.station", stylers: [{ visibility: "off" }] },
];
