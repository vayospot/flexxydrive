export interface RideRequestPayload {
  id: string;
  pickup: {
    address: string;
    distanceKm: number;
    etaMinutes: number;
    coordinates: { latitude: number; longitude: number };
  };
  dropoff: {
    address: string;
    distanceKm: number;
    etaMinutes: number;
    coordinates: { latitude: number; longitude: number };
  };
  fare: number;
  currency: string;
}

export interface CounterOfferPayload {
  rideId: string;
  originalFare: number;
  counterFare: number;
  note?: string;
}

export interface FallbackMetrics {
  pickupKm: number;
  pickupMin: number;
  tripKm: number;
  tripMin: number;
}

export interface RoutePreset {
  name: string;
  driver: { latitude: number; longitude: number };
  pickup: { latitude: number; longitude: number; address: string };
  dropoff: { latitude: number; longitude: number; address: string };
  fallbackMetrics: FallbackMetrics;
}