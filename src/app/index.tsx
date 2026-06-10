import { MapBackground } from "@/components/MapBackground";
import { CounterOfferSheet } from "@/features/ride-takeover/CounterOfferSheet";
import { RideTakeoverSheet } from "@/features/ride-takeover/RideTakeoverSheet";
import tw from "@/lib/tailwind";
import { RideStore } from "@/services/rideSimulationService";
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
    if (incomingRideId) {
      // Fetch the dynamically generated ride from the Memory Store
      const storedRide = RideStore.getRide();

      if (storedRide && storedRide.id === incomingRideId) {
        setRide(storedRide);
        setSheetVisible(true);
      }

      // Clean the URL param so it doesn't re-trigger
      router.setParams({ incomingRideId: "" });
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
