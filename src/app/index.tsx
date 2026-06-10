import { useState } from "react";
import { View } from "react-native";
import { MapBackground } from "@/components/MapBackground";
import { RideTakeoverSheet } from "@/features/ride-takeover/RideTakeoverSheet";
import { CounterOfferSheet } from "@/features/ride-takeover/CounterOfferSheet";
import { CounterOfferPayload } from "@/types/ride.types";
import { MOCK_RIDE } from "@/services/mockRide";
import tw from "@/lib/tailwind";

export default function Index() {
  const [sheetVisible, setSheetVisible] = useState(true);
  const [counterOfferVisible, setCounterOfferVisible] = useState(false);

  const handleAccept = () => {
    setSheetVisible(false);
  };

  const handleDecline = () => {
    setSheetVisible(false);
  };

  const handleCounterOffer = () => {
    setCounterOfferVisible(true);
  };

  const handleCounterOfferDismiss = () => {
    setCounterOfferVisible(false);
  };

  const handleCounterOfferSubmit = (payload: CounterOfferPayload) => {
    setCounterOfferVisible(false);
    // TODO: send counter offer to backend
    console.log("Counter offer submitted:", payload);
  };

  return (
    <View style={tw`flex-1`}>
      <MapBackground
        pickupCoords={{ latitude: 6.5244, longitude: 3.3792 }}
        dropoffCoords={{ latitude: 6.5814, longitude: 3.3415 }}
      />
      <RideTakeoverSheet
        ride={MOCK_RIDE}
        visible={sheetVisible}
        onAccept={handleAccept}
        onDecline={handleDecline}
        onCounterOffer={handleCounterOffer}
      />
      <CounterOfferSheet
        visible={counterOfferVisible}
        originalFare={MOCK_RIDE.fare}
        currency={MOCK_RIDE.currency}
        rideId={MOCK_RIDE.id}
        onDismiss={handleCounterOfferDismiss}
        onSubmit={handleCounterOfferSubmit}
      />
    </View>
  );
}
