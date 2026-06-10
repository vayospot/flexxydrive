import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import { Colors } from "../constants/Colors";
import tw from "../lib/tailwind";
import { fetchRoute } from "../utils/directions";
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
  const [isMapReady, setIsMapReady] = useState(false);
  const [routeCoords, setRouteCoords] = useState<
    { latitude: number; longitude: number }[]
  >([]);

  const pickupLat = pickupCoords?.latitude;
  const pickupLng = pickupCoords?.longitude;
  const dropoffLat = dropoffCoords?.latitude;
  const dropoffLng = dropoffCoords?.longitude;

  useEffect(() => {
    if (!pickupLat || !pickupLng || !dropoffLat || !dropoffLng) {
      setRouteCoords([]);
      return;
    }

    let cancelled = false;

    const getRoute = async () => {
      const coords = await fetchRoute(
        { latitude: pickupLat, longitude: pickupLng },
        { latitude: dropoffLat, longitude: dropoffLng },
      );
      if (!cancelled) {
        setRouteCoords(coords);
      }
    };

    getRoute();

    return () => {
      cancelled = true;
    };
  }, [pickupLat, pickupLng, dropoffLat, dropoffLng]);

  useEffect(() => {
    if (isMapReady && pickupLat && dropoffLat && mapRef.current) {
      const pointsToFit =
        routeCoords.length >= 2
          ? [routeCoords[0], routeCoords[routeCoords.length - 1]]
          : [
              { latitude: pickupLat, longitude: pickupLng! },
              { latitude: dropoffLat, longitude: dropoffLng! },
            ];

      mapRef.current.fitToCoordinates(pointsToFit, {
        edgePadding: { top: 100, right: 60, bottom: 420, left: 60 },
        animated: true,
      });
    }
  }, [isMapReady, pickupLat, pickupLng, dropoffLat, dropoffLng, routeCoords]);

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
        customMapStyle={isMapReady ? darkMapStyle : undefined}
        userInterfaceStyle="dark"
        initialRegion={defaultRegion}
        showsUserLocation={false}
        pitchEnabled={false}
        rotateEnabled={false}
        showsPointsOfInterests={false}
        showsBuildings={false}
        showsIndoors={false}
        showsCompass={false}
        onMapReady={() => setIsMapReady(true)}
      >
        {pickupCoords && (
          <Marker coordinate={pickupCoords} anchor={{ x: 0.5, y: 0.7 }}>
            <View style={tw`items-center justify-center`}>
              <View
                style={[
                  tw`px-3 py-1.5 rounded-md mb-1.5 shadow-lg`,
                  { backgroundColor: Colors.background },
                ]}
              >
                <Text
                  style={tw`text-[10px] font-extrabold text-mapTextPrimary tracking-widest uppercase`}
                >
                  PICKUP
                </Text>
              </View>
              <View
                style={tw`w-10 h-10 rounded-full bg-success/15 items-center justify-center`}
              >
                <View
                  style={tw`w-6 h-6 rounded-full bg-success border-2 border-white items-center justify-center shadow-md`}
                >
                  <View style={tw`w-2.5 h-2.5 rounded-full bg-white`} />
                </View>
              </View>
            </View>
          </Marker>
        )}

        {dropoffCoords && (
          <Marker coordinate={dropoffCoords} anchor={{ x: 0.5, y: 0.7 }}>
            <View style={tw`items-center justify-center`}>
              <View
                style={[
                  tw`px-3 py-1.5 rounded-md mb-1.5 shadow-lg`,
                  { backgroundColor: Colors.background },
                ]}
              >
                <Text
                  style={tw`text-[10px] font-extrabold text-mapTextPrimary tracking-widest uppercase`}
                >
                  DROP
                </Text>
              </View>
              <View
                style={tw`w-10 h-10 rounded-full bg-brand/15 items-center justify-center`}
              >
                <View
                  style={tw`w-6 h-6 rounded-full bg-brandLight border-2 border-white items-center justify-center shadow-md`}
                >
                  <View style={tw`w-2.5 h-2.5 rounded-full bg-white`} />
                </View>
              </View>
            </View>
          </Marker>
        )}

        {polylineCoords.length >= 2 && (
          <>
            <Polyline
              coordinates={polylineCoords}
              strokeColor="rgba(138, 51, 255, 0.35)"
              strokeWidth={7}
              lineCap="round"
              lineJoin="round"
            />
            <Polyline
              coordinates={polylineCoords}
              strokeColor="#FFFFFF"
              strokeWidth={3}
              lineCap="round"
              lineJoin="round"
            />
          </>
        )}
      </MapView>
    </View>
  );
};
