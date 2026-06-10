import { MapBackground } from "@/components/MapBackground";
import { CounterOfferSheet } from "@/features/ride-takeover/CounterOfferSheet";
import { RideTakeoverSheet } from "@/features/ride-takeover/RideTakeoverSheet";
import tw from "@/lib/tailwind";
import {
  RideStore,
  getPersistedRide,
  removePersistedRide,
} from "@/services/rideSimulationService";
import { CounterOfferPayload, RideRequestPayload } from "@/types/ride.types";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

export default function Index() {
  const router = useRouter();
  const { incomingRideId } = useLocalSearchParams<{ incomingRideId: string }>();

  const [ride, setRide] = useState<RideRequestPayload | null>(null);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [counterOfferVisible, setCounterOfferVisible] = useState(false);

  useEffect(() => {
    console.log("[Index] incomingRideId param:", incomingRideId);

    if (incomingRideId) {
      // Try memory store first
      let storedRide = RideStore.getRide();

      if (storedRide && storedRide.id === incomingRideId) {
        console.log("[Index] Found ride in memory:", storedRide.id);
        setRide(storedRide);
        setSheetVisible(true);
        router.setParams({ incomingRideId: "" });
        return;
      }

      // Try AsyncStorage
      const loadFromStorage = async () => {
        console.log(
          "[Index] Checking AsyncStorage for rideId:",
          incomingRideId,
        );
        const persistedRide = await getPersistedRide(incomingRideId);
        if (persistedRide) {
          console.log("[Index] Found ride in AsyncStorage:", persistedRide.id);
          setRide(persistedRide);
          setSheetVisible(true);
          await removePersistedRide(incomingRideId);
        } else {
          console.warn("[Index] No ride found for ID:", incomingRideId);
        }
        router.setParams({ incomingRideId: "" });
      };

      loadFromStorage();
    }
  }, [incomingRideId]);

  const handleAccept = () => setSheetVisible(false);
  const handleDecline = () => setSheetVisible(false);
  const handleCounterOffer = () => setCounterOfferVisible(true);
  const handleCounterOfferDismiss = () => setCounterOfferVisible(false);

  const handleCounterOfferSubmit = (payload: CounterOfferPayload) => {
    console.log("Counter offer submitted:", payload);
    setCounterOfferVisible(false);
    setSheetVisible(false);
  };

  return (
    <View style={tw`flex-1 bg-black`}>
      <MapBackground
        pickupCoords={ride?.pickup.coordinates}
        dropoffCoords={ride?.dropoff.coordinates}
      />

      {ride && (
        <RideTakeoverSheet
          ride={ride}
          visible={sheetVisible}
          onAccept={handleAccept}
          onDecline={handleDecline}
          onCounterOffer={handleCounterOffer}
        />
      )}

      {ride && (
        <CounterOfferSheet
          visible={counterOfferVisible}
          originalFare={ride.fare}
          currency={ride.currency}
          rideId={ride.id}
          onDismiss={handleCounterOfferDismiss}
          onSubmit={handleCounterOfferSubmit}
        />
      )}
    </View>
  );
}
