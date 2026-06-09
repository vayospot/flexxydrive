import { useState } from "react";
import { View } from "react-native";
import { MapBackground } from "@/components/MapBackground";
import { RideTakeoverSheet } from "@/features/ride-takeover/RideTakeoverSheet";
import { MOCK_RIDE } from "@/services/mockRide";
import tw from "@/lib/tailwind";

export default function Index() {
  const [sheetVisible, setSheetVisible] = useState(true);

  const handleAccept = () => {
    setSheetVisible(false);
  };

  const handleDecline = () => {
    setSheetVisible(false);
  };

  const handleCounterOffer = () => {
    // TODO: open Z-2 counter offer sheet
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
    </View>
  );
}