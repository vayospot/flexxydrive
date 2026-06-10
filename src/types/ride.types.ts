export interface RideRequestPayload {
  id: string;
  pickup: {
    address: string;
    distanceKm: number;
    etaMinutes: number;
  };
  dropoff: {
    address: string;
    distanceKm: number;
    etaMinutes: number;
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
