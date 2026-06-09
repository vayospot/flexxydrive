/**
 * Google Maps Route fetching and decoding.
 * Tries Google Directions API first, then falls back to OSRM
 */

import { LatLng } from "react-native-maps";

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
const OSRM_BASE_URL = "https://router.project-osrm.org/route/v1/driving";

/**
 * Fetches driving route coordinates between source and destination.
 * Returns an array of LatLng points that follow actual roads,
 * or an empty array if both providers fail.
 */
export async function fetchRoute(
  source: LatLng,
  destination: LatLng,
): Promise<LatLng[]> {
  // 1. Attempt Google Directions API (recommended, but expensive)
  if (GOOGLE_API_KEY) {
    try {
      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${source.latitude},${source.longitude}&destination=${destination.latitude},${destination.longitude}&key=${GOOGLE_API_KEY}`;

      const response = await fetch(url);
      const json = await response.json();

      if (json.status === "OK" && json.routes?.length) {
        console.log("[directions] Google route found");
        const encodedPoints = json.routes[0].overview_polyline.points;
        return decodeGooglePolyline(encodedPoints);
      }

      console.warn(
        "[directions] Google API failed or returned no routes:",
        json.status,
        json.error_message,
      );
    } catch (error) {
      console.warn("[directions] Google API error:", error);
    }
  }

  // 2. Fallback to OSRM (free, no key required)
  try {
    const osrmUrl = `${OSRM_BASE_URL}/${source.longitude},${source.latitude};${destination.longitude},${destination.latitude}?geometries=geojson&overview=full`;

    const response = await fetch(osrmUrl);
    const json = await response.json();

    if (json.code === "Ok" && json.routes?.length) {
      console.log("[directions] OSRM route found");
      // OSRM returns [lng, lat] arrays – swap to {lat, lng}
      return json.routes[0].geometry.coordinates.map(
        ([lng, lat]: [number, number]) => ({
          latitude: lat,
          longitude: lng,
        }),
      );
    }

    console.warn("[directions] OSRM failed:", json.code);
  } catch (error) {
    console.warn("[directions] OSRM error:", error);
  }

  return [];
}

/**
 * Decodes Google-encoded polyline string into an array of LatLng points.
 */
function decodeGooglePolyline(encoded: string): LatLng[] {
  const points: LatLng[] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte: number;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push({
      latitude: lat / 1e5,
      longitude: lng / 1e5,
    });
  }

  return points;
}
