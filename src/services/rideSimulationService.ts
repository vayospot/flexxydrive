import AsyncStorage from "@react-native-async-storage/async-storage";
import { RideRequestPayload } from "../types/ride.types";
import { PRESETS } from "./mockRide";

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

export const RideStore = {
  currentRide: null as RideRequestPayload | null,
  setRide: (ride: RideRequestPayload) => {
    RideStore.currentRide = ride;
  },
  getRide: () => RideStore.currentRide,
};

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.status === "OK" && data.results.length > 0) {
    return data.results[0].formatted_address;
  }
  throw new Error(
    `Geocoding failed: ${data.status} - ${data.error_message || ""}`,
  );
}

async function getDistanceMatrix(
  origin: { latitude: number; longitude: number },
  destination: { latitude: number; longitude: number },
) {
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin.latitude},${origin.longitude}&destinations=${destination.latitude},${destination.longitude}&departure_time=now&key=${GOOGLE_API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.status === "OK" && data.rows[0].elements[0].status === "OK") {
    return data.rows[0].elements[0];
  }
  throw new Error(
    `Distance Matrix failed: ${data.status} - ${data.error_message || ""}`,
  );
}

export async function generateDynamicRide(): Promise<RideRequestPayload> {
  const preset = PRESETS[Math.floor(Math.random() * PRESETS.length)];

  // Set default fallback values
  let pickupAddress = preset.pickup.address;
  let dropoffAddress = preset.dropoff.address;
  let pickupDistKm = preset.fallbackMetrics.pickupKm;
  let pickupEtaMins = preset.fallbackMetrics.pickupMin;
  let dropoffDistKm = preset.fallbackMetrics.tripKm;
  let dropoffTrafficMins = preset.fallbackMetrics.tripMin;
  let dropoffBaseMins = preset.fallbackMetrics.tripMin;

  // Attempt to fetch Live Google Data
  if (GOOGLE_API_KEY) {
    try {
      const [livePickupAddress, liveDropoffAddress] = await Promise.all([
        reverseGeocode(preset.pickup.latitude, preset.pickup.longitude),
        reverseGeocode(preset.dropoff.latitude, preset.dropoff.longitude),
      ]);

      pickupAddress = livePickupAddress;
      dropoffAddress = liveDropoffAddress;

      const [driverToPickup, pickupToDropoff] = await Promise.all([
        getDistanceMatrix(preset.driver, preset.pickup),
        getDistanceMatrix(preset.pickup, preset.dropoff),
      ]);

      pickupDistKm = Number((driverToPickup.distance.value / 1000).toFixed(1));
      pickupEtaMins = Math.round(driverToPickup.duration.value / 60);

      dropoffDistKm = Number(
        (pickupToDropoff.distance.value / 1000).toFixed(1),
      );
      dropoffBaseMins = pickupToDropoff.duration.value / 60;
      dropoffTrafficMins =
        (pickupToDropoff.duration_in_traffic?.value ||
          pickupToDropoff.duration.value) / 60;
    } catch (error) {
      // If Google rejects the API key (e.g. billing error), we land here silently.
      console.warn(
        "[Ride Simulation] Live API failed. Falling back to preset data.",
        error,
      );
    }
  }

  // Dynamic Pricing
  const BASE_FARE = 1000;
  const RATE_PER_KM = 150;
  const RATE_PER_MIN = 50;

  // Surge Multiplier based on live traffic
  const trafficMultiplier =
    dropoffBaseMins > 0 ? dropoffTrafficMins / dropoffBaseMins : 1;
  const surgeMultiplier = Math.max(1, trafficMultiplier);

  const rawFare =
    BASE_FARE + dropoffDistKm * RATE_PER_KM + dropoffTrafficMins * RATE_PER_MIN;
  const totalFare = Math.round((rawFare * surgeMultiplier) / 100) * 100;

  const ridePayload: RideRequestPayload = {
    id: `ride-${Date.now()}`,
    pickup: {
      address: pickupAddress,
      distanceKm: pickupDistKm,
      etaMinutes: pickupEtaMins,
      coordinates: preset.pickup,
    },
    dropoff: {
      address: dropoffAddress,
      distanceKm: dropoffDistKm,
      etaMinutes: Math.round(dropoffTrafficMins),
      coordinates: preset.dropoff,
    },
    fare: totalFare,
    currency: "₦",
  };

  RideStore.setRide(ridePayload);

  try {
    await AsyncStorage.setItem(
      `ride_${ridePayload.id}`,
      JSON.stringify(ridePayload),
    );
    await AsyncStorage.setItem("latest_ride_id", ridePayload.id);
    console.log(`[RideSim] Saved ride ${ridePayload.id} to AsyncStorage`);
  } catch (e) {
    console.warn("Failed to persist ride to AsyncStorage", e);
  }

  return ridePayload;
}

export async function getPersistedRide(
  rideId: string,
): Promise<RideRequestPayload | null> {
  try {
    const data = await AsyncStorage.getItem(`ride_${rideId}`);
    if (data) {
      console.log(`[RideSim] Loaded ride ${rideId} from AsyncStorage`);
      return JSON.parse(data) as RideRequestPayload;
    }
    console.log(`[RideSim] No persisted ride found for ${rideId}`);
    return null;
  } catch (e) {
    console.warn("Failed to load ride from AsyncStorage", e);
    return null;
  }
}

export async function removePersistedRide(rideId: string) {
  try {
    await AsyncStorage.removeItem(`ride_${rideId}`);
    const latestId = await AsyncStorage.getItem("latest_ride_id");
    if (latestId === rideId) {
      await AsyncStorage.removeItem("latest_ride_id");
    }
    console.log(`[RideSim] Removed ride ${rideId} from AsyncStorage`);
  } catch (e) {
    console.warn("Failed to remove ride from AsyncStorage", e);
  }
}
