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
