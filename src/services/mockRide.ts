import { RideRequestPayload } from "../types/ride.types";

export const MOCK_RIDE: RideRequestPayload = {
  id: "ride-001",
  pickup: {
    address: "24 Bode Thomas, Surulere",
    distanceKm: 2.3,
    etaMinutes: 6,
  },
  dropoff: {
    address: "15 Adeola Odeku, Victoria Island",
    distanceKm: 12.4,
    etaMinutes: 28,
  },
  fare: 1800,
  currency: "₦",
};