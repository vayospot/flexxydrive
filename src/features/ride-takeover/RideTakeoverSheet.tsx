import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useCallback, useMemo, useRef } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { CircularTimer } from "../../components/ui/CircularTimer";
import { SwipeButton } from "../../components/ui/SwipeButton";
import { Colors } from "../../constants/Colors";
import tw from "../../lib/tailwind";
import { RideRequestPayload } from "../../types/ride.types";

interface RideTakeoverSheetProps {
  ride: RideRequestPayload;
  visible: boolean;
  onDecline: () => void;
  onAccept: () => void;
  onCounterOffer: () => void;
}

export const RideTakeoverSheet = ({
  ride,
  visible,
  onDecline,
  onAccept,
  onCounterOffer,
}: RideTakeoverSheetProps) => {
  const bottomSheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ["15%", "85%"], []);

  const handleSheetChanges = useCallback((index: number) => {
    if (index === 0) {
      // Collapsed to 15% — acts as notification overlay
    }
  }, []);

  if (!visible) return null;

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={1}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enablePanDownToClose={false}
      onChange={handleSheetChanges}
      backgroundStyle={{ backgroundColor: Colors.background }}
      handleIndicatorStyle={{
        backgroundColor: Colors.mapRoadBorder,
        width: 40,
      }}
    >
      <BottomSheetView style={tw`flex-1 px-6 pb-8`}>
        {/* TOP ROW: Fare & Timer & X Decline */}
        <View style={tw`flex-row justify-between items-center mb-6 mt-2`}>
          <View>
            <Text style={tw`text-sm font-medium text-textSecondary mb-1`}>
              New Request
            </Text>
            <Text
              style={tw`text-4xl font-extrabold tracking-tight text-textPrimary`}
            >
              {ride.currency}
              {ride.fare.toLocaleString()}
            </Text>
          </View>

          <View style={tw`flex-row items-center gap-4`}>
            <CircularTimer duration={15} onExpire={onDecline} />

            {/* Decline — X button, top right, psychologically discouraged */}
            <TouchableOpacity
              onPress={onDecline}
              style={tw`p-2 rounded-full bg-mapLand`}
            >
              <Text style={tw`text-textSecondary text-lg font-bold`}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LOCATIONS STACK */}
        <View style={tw`p-4 rounded-2xl mb-6 bg-mapLand`}>
          {/* Pickup */}
          <View style={tw`flex-row items-center`}>
            <View style={tw`w-3 h-3 rounded-full bg-success mr-4`} />
            <Text
              style={tw`flex-1 text-base font-medium text-textPrimary`}
              numberOfLines={1}
            >
              {ride.pickup.address}
            </Text>
          </View>

          {/* Connecting dashed line */}
          <View style={tw`flex-row items-center my-1`}>
            <View style={tw`w-3 items-center`}>
              <View
                style={tw`w-[2px] h-5 bg-mapRoadBorder border-l border-dashed border-mapTextTertiary`}
              />
            </View>
          </View>

          {/* Dropoff */}
          <View style={tw`flex-row items-center`}>
            <View style={tw`w-3 h-3 bg-textTertiary mr-4`} />
            <Text
              style={tw`flex-1 text-base font-medium text-textPrimary`}
              numberOfLines={1}
            >
              {ride.dropoff.address}
            </Text>
          </View>
        </View>

        {/* DISTANCE PILLS */}
        <View style={tw`flex-row gap-3 mb-auto`}>
          <View
            style={tw`flex-row items-center px-3 py-2 rounded-full bg-mapLand`}
          >
            <Ionicons
              name="car"
              size={16}
              color={tw.color("success")}
              style={tw`mr-2`}
            />
            <Text style={tw`text-xs font-semibold text-textSecondary`}>
              {ride.pickup.distanceKm} km · {ride.pickup.etaMinutes} min
            </Text>
          </View>
          <View
            style={tw`flex-row items-center px-3 py-2 rounded-full bg-mapLand`}
          >
            <Ionicons
              name="navigate"
              size={16}
              color={tw.color("textSecondary")}
              style={tw`mr-2`}
            />
            <Text style={tw`text-xs font-semibold text-textSecondary`}>
              {ride.dropoff.distanceKm} km · {ride.dropoff.etaMinutes} min
            </Text>
          </View>
        </View>

        {/* ACTIONS */}
        <View style={tw`mt-8 items-center`}>
          {/* Counter Offer — visible tertiary button */}
          <TouchableOpacity
            onPress={onCounterOffer}
            style={tw`py-3 px-6 rounded-full border border-mapRoadBorder mb-4 w-full items-center`}
          >
            <Text style={tw`font-bold text-base text-textPrimary`}>
              Counter Offer
            </Text>
          </TouchableOpacity>

          {/* Accept — swipe to prevent accidental accepts */}
          <SwipeButton onAccept={onAccept} />
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
};
