import { RoutePreset } from "../types/ride.types";

export const PRESETS: RoutePreset[] = [
  {
    name: "Surulere to VI",
    driver: { latitude: 6.502, longitude: 3.358 },
    pickup: {
      latitude: 6.5,
      longitude: 3.36,
      address: "24 Bode Thomas St, Surulere",
    },
    dropoff: {
      latitude: 6.4281,
      longitude: 3.4215,
      address: "15 Adeola Odeku, Victoria Island",
    },
    fallbackMetrics: { pickupKm: 0.8, pickupMin: 3, tripKm: 14.2, tripMin: 32 },
  },
  {
    name: "Ikeja to Lekki",
    driver: { latitude: 6.598, longitude: 3.352 },
    pickup: {
      latitude: 6.601,
      longitude: 3.3514,
      address: "Computer Village, Ikeja",
    },
    dropoff: {
      latitude: 6.4464,
      longitude: 3.4731,
      address: "Lekki Phase 1, Lekki",
    },
    fallbackMetrics: { pickupKm: 1.2, pickupMin: 5, tripKm: 28.4, tripMin: 55 },
  },
  {
    name: "Yaba to Ikoyi",
    driver: { latitude: 6.518, longitude: 3.375 },
    pickup: {
      latitude: 6.5158,
      longitude: 3.3785,
      address: "Herbert Macaulay Way, Yaba",
    },
    dropoff: {
      latitude: 6.4549,
      longitude: 3.4262,
      address: "Alfred Rewane Rd, Ikoyi",
    },
    fallbackMetrics: { pickupKm: 0.5, pickupMin: 2, tripKm: 9.8, tripMin: 24 },
  },
  {
    name: "Lekki to Ajah",
    driver: { latitude: 6.448, longitude: 3.48 },
    pickup: {
      latitude: 6.441,
      longitude: 3.482,
      address: "Chevron Drive, Lekki",
    },
    dropoff: {
      latitude: 6.463,
      longitude: 3.568,
      address: "Ajah Bus Stop, Ajah",
    },
    fallbackMetrics: { pickupKm: 1.5, pickupMin: 6, tripKm: 11.2, tripMin: 28 },
  },
];