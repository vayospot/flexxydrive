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
  const snapPoints = useMemo(() => ["15%", "80%"], []);

  const handleSheetChanges = useCallback((index: number) => {
    if (index === 0) {
      // Collapsed to 15% to act as notification overlay
    }
  }, []);

  const parseAddress = (address: string) => {
    const parts = address.split(",");
    const primary = parts[0]?.trim() || "";
    const secondary = parts.slice(1).join(",").trim() || "";
    return { primary, secondary };
  };

  const parsedPickup = parseAddress(ride.pickup.address);
  const parsedDropoff = parseAddress(ride.dropoff.address);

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
        width: 50,
      }}
    >
      <BottomSheetView style={tw`flex-1 px-6 pb-10`}>
        <View style={tw`flex-row justify-between items-center mb-6 mt-3`}>
          <View>
            <Text
              style={tw`text-xs font-bold text-success uppercase tracking-wider mb-1`}
            >
              New Request
            </Text>

            <Text
              style={tw`text-4xl font-black tracking-tight text-textPrimary`}
            >
              {ride.currency}
              {ride.fare.toLocaleString()}
            </Text>
          </View>

          <View style={tw`flex-row items-center gap-3.5`}>
            <CircularTimer duration={15} onExpire={onDecline} />

            <TouchableOpacity
              onPress={onDecline}
              activeOpacity={0.7}
              style={[
                tw`p-2.5 rounded-full border border-slate-800/80`,
                { backgroundColor: Colors.surfaceElevated },
              ]}
            >
              <Ionicons
                name="close-outline"
                size={20}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* LOCATION TIMELINE */}
        <View
          style={[
            tw`p-5 rounded-2xl mb-5 border border-slate-800/50`,
            { backgroundColor: Colors.surfaceElevated },
          ]}
        >
          <View>
            {/* Pickup row */}
            <View style={tw`flex-row items-center`}>
              <View style={tw`items-center justify-center mr-4 w-6`}>
                <View
                  style={tw`w-4 h-4 rounded-full border-2 border-success bg-slate-900 items-center justify-center`}
                >
                  <View style={tw`w-1.5 h-1.5 rounded-full bg-success`} />
                </View>
              </View>
              <View style={tw`flex-1`}>
                <Text
                  style={tw`text-base font-bold text-textPrimary`}
                  numberOfLines={1}
                >
                  {parsedPickup.primary}
                </Text>
                {parsedPickup.secondary ? (
                  <Text
                    style={tw`text-sm text-textPrimary mt-0.5`}
                    numberOfLines={1}
                  >
                    {parsedPickup.secondary}
                  </Text>
                ) : null}
              </View>
            </View>

            {/* Trace line */}
            <View style={tw`flex-row items-center my-1 h-5`}>
              <View style={tw`w-6 items-center justify-center`}>
                <View style={tw`w-[1.5px] h-6 bg-white/80`} />
              </View>
            </View>

            {/* Dropoff */}
            <View style={tw`flex-row items-center`}>
              <View style={tw`items-center justify-center mr-4 w-6`}>
                <View
                  style={tw`w-4 h-4 rounded-full border-2 border-brandLight bg-slate-900 items-center justify-center`}
                >
                  <View style={tw`w-1.5 h-1.5 rounded-full bg-brandLight`} />
                </View>
              </View>
              <View style={tw`flex-1`}>
                <Text
                  style={tw`text-base font-bold text-textPrimary`}
                  numberOfLines={1}
                >
                  {parsedDropoff.primary}
                </Text>
                {parsedDropoff.secondary ? (
                  <Text
                    style={tw`text-sm text-textPrimary mt-0.5`}
                    numberOfLines={1}
                  >
                    {parsedDropoff.secondary}
                  </Text>
                ) : null}
              </View>
            </View>
          </View>
        </View>

        {/* TRIP METRIC INFO CARDS */}
        <View
          style={[
            tw`flex-row justify-between items-center rounded-2xl p-4.5 mb-8 border border-slate-800/40`,
            { backgroundColor: Colors.surfaceElevated },
          ]}
        >
          <View
            style={tw`flex-1 flex-row items-center justify-center border-r border-slate-800/60 pr-2`}
          >
            <Ionicons name="car-outline" size={20} color={Colors.success} />
            <View style={tw`ml-3`}>
              <Text
                style={tw`text-[10px] text-textSecondary uppercase tracking-wider font-extrabold`}
              >
                Pickup
              </Text>
              <Text style={tw`text-sm font-bold text-textPrimary mt-0.5`}>
                {ride.pickup.distanceKm} km · {ride.pickup.etaMinutes}m
              </Text>
            </View>
          </View>

          <View style={tw`flex-1 flex-row items-center justify-center pl-4`}>
            <Ionicons
              name="navigate-outline"
              size={20}
              color={Colors.brandLight}
            />
            <View style={tw`ml-3`}>
              <Text
                style={tw`text-[10px] text-textSecondary uppercase tracking-wider font-extrabold`}
              >
                Trip Dist.
              </Text>
              <Text style={tw`text-sm font-bold text-textPrimary mt-0.5`}>
                {ride.dropoff.distanceKm} km · {ride.dropoff.etaMinutes}m
              </Text>
            </View>
          </View>
        </View>

        {/* ACTIONS */}
        <View style={tw`mt-auto items-center`}>
          <TouchableOpacity
            onPress={onCounterOffer}
            activeOpacity={0.85}
            style={[
              tw`flex-row items-center justify-center py-4 rounded-2xl border border-slate-700/80 mb-4.5 w-full`,
            ]}
          >
            <Ionicons
              name="cash-outline"
              size={20}
              color={Colors.textPrimary}
              style={tw`mr-2`}
            />
            <Text style={tw`font-extrabold text-base text-textPrimary`}>
              Counter Offer
            </Text>
          </TouchableOpacity>

          {/* Accept Slide mechanism */}
          <SwipeButton onAccept={onAccept} />
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
};
