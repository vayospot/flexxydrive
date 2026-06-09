import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import tw from "../lib/tailwind";
import { darkMapStyle } from "../utils/mapStyle";
import { fetchRoute } from "../utils/directions";

interface MapBackgroundProps {
  pickupCoords?: { latitude: number; longitude: number };
  dropoffCoords?: { latitude: number; longitude: number };
}

export const MapBackground = ({
  pickupCoords,
  dropoffCoords,
}: MapBackgroundProps) => {
  const mapRef = useRef<MapView>(null);
  const [routeCoords, setRouteCoords] = useState<
    { latitude: number; longitude: number }[]
  >([]);

  useEffect(() => {
    if (!pickupCoords || !dropoffCoords) {
      setRouteCoords([]);
      return;
    }

    let cancelled = false;

    const getRoute = async () => {
      const coords = await fetchRoute(pickupCoords, dropoffCoords);
      if (!cancelled) {
        setRouteCoords(coords);
      }
    };

    getRoute();

    return () => {
      cancelled = true;
    };
  }, [pickupCoords, dropoffCoords]);

  useEffect(() => {
    if (pickupCoords && dropoffCoords && mapRef.current) {
      // Use route coordinates for fitting if available, otherwise fall back to direct points
      const pointsToFit =
        routeCoords.length >= 2
          ? [routeCoords[0], routeCoords[routeCoords.length - 1]]
          : [pickupCoords, dropoffCoords];

      mapRef.current.fitToCoordinates(pointsToFit, {
        edgePadding: { top: 100, right: 50, bottom: 400, left: 50 },
        animated: true,
      });
    }
  }, [pickupCoords, dropoffCoords, routeCoords]);

  const defaultRegion = {
    latitude: 6.5244,
    longitude: 3.3792,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const polylineCoords = routeCoords.length >= 2 ? routeCoords : [];

  return (
    <View style={tw`flex-1`}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFill}
        customMapStyle={darkMapStyle}
        initialRegion={defaultRegion}
        showsUserLocation={false}
        pitchEnabled={false}
      >
        {pickupCoords && (
          <Marker coordinate={pickupCoords} title="Pickup">
            <View
              style={tw`w-6 h-4 rounded-md bg-success border-2 border-white`}
            />
          </Marker>
        )}

        {dropoffCoords && (
          <Marker coordinate={dropoffCoords} title="Dropoff">
            <View
              style={tw`w-6 h-4 rounded-md bg-danger border-2 border-white`}
            />
          </Marker>
        )}

        {polylineCoords.length >= 2 && <Polyline coordinates={polylineCoords} strokeColor="#ffffff" strokeWidth={3} />}
      </MapView>

      <View style={[StyleSheet.absoluteFill, tw`pointer-events-none`]} />
    </View>
  );
};
