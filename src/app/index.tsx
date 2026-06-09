import { MapBackground } from "@/components/MapBackground";
import tw from "@/lib/tailwind";
import { View } from "react-native";

export default function Index() {
  return (
    <View style={tw`flex-1`}>
      <MapBackground
        pickupCoords={{ latitude: 6.5244, longitude: 3.3792 }}
        dropoffCoords={{ latitude: 6.5814, longitude: 3.3415 }}
      />
    </View>
  );
}
