import { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import tw from "../lib/tailwind";
import { darkMapStyle } from "../utils/mapStyle";

interface MapBackgroundProps {
  pickupCoords?: { latitude: number; longitude: number };
  dropoffCoords?: { latitude: number; longitude: number };
}

export const MapBackground = ({
  pickupCoords,
  dropoffCoords,
}: MapBackgroundProps) => {
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    if (pickupCoords && dropoffCoords && mapRef.current) {
      mapRef.current.fitToCoordinates([pickupCoords, dropoffCoords], {
        edgePadding: { top: 100, right: 50, bottom: 400, left: 50 },
        animated: true,
      });
    }
  }, [pickupCoords, dropoffCoords]);

  const defaultRegion = {
    latitude: 6.5244,
    longitude: 3.3792,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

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

        {pickupCoords && dropoffCoords && (
          <Polyline
            coordinates={[pickupCoords, dropoffCoords]}
            strokeColor="#fff"
            strokeWidth={3}
          />
        )}
      </MapView>

      <View style={[StyleSheet.absoluteFill, tw`pointer-events-none`]} />
    </View>
  );
};
