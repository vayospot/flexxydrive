import Ionicons from "@expo/vector-icons/Ionicons";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../constants/Colors";
import tw from "../lib/tailwind";
import { scheduleRideNotification } from "../services/notificationService";
import { generateDynamicRide } from "../services/rideSimulationService";

export default function TestMode() {
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      return;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const triggerSimulation = async () => {
    try {
      setIsGenerating(true);
      const ride = await generateDynamicRide();

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await scheduleRideNotification(ride.id, 5);
      setCountdown(5);
    } catch (error) {
      console.error(error);
      alert("Failed to generate ride. Check your Google Maps API Key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const isSimulating = countdown !== null;

  return (
    <View style={[tw`flex-1 bg-black p-6`, { paddingTop: insets.top }]}>
      <View style={tw`mb-8 mt-16`}>
        <Text style={tw`text-3xl font-black text-white tracking-tight`}>
          Simulator
        </Text>
        <Text style={tw`text-sm text-textSecondary mt-1`}>
          Live API connections active.
        </Text>
      </View>
      <View style={tw`flex-row flex-wrap justify-between`}>
        {/* Ride Simulator */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={isSimulating || isGenerating ? undefined : triggerSimulation}
          style={[
            tw`w-[48%] aspect-square rounded-3xl p-5 justify-between border`,
            {
              backgroundColor: Colors.surfaceElevated,
              borderColor: isSimulating ? Colors.success : Colors.border,
            },
          ]}
        >
          <View style={tw`flex-row justify-between items-start`}>
            <View
              style={[
                tw`w-10 h-10 rounded-full items-center justify-center`,
                {
                  backgroundColor: isSimulating
                    ? `${Colors.success}20`
                    : Colors.surface,
                },
              ]}
            >
              {isGenerating ? (
                <ActivityIndicator color={Colors.success} size="small" />
              ) : (
                <Ionicons
                  name={isSimulating ? "timer-outline" : "car-sport"}
                  size={20}
                  color={isSimulating ? Colors.success : Colors.textPrimary}
                />
              )}
            </View>
            {isSimulating && (
              <View
                style={[
                  tw`w-2.5 h-2.5 rounded-full`,
                  { backgroundColor: Colors.success },
                ]}
              />
            )}
          </View>
          <View>
            <Text
              style={[
                tw`text-base font-bold`,
                { color: isSimulating ? Colors.success : Colors.textPrimary },
              ]}
            >
              {isGenerating
                ? "Generating..."
                : isSimulating
                  ? `Firing in ${countdown}s`
                  : "Incoming Ride"}
            </Text>
            <Text
              style={[
                tw`text-[11px] font-medium mt-1`,
                { color: Colors.textSecondary },
              ]}
            >
              {isGenerating
                ? "Calling Google APIs"
                : isSimulating
                  ? "Background the app now."
                  : "Live geo & pricing dispatch."}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Dummy Settings */}
        <View
          style={[
            tw`w-[48%] aspect-square rounded-3xl p-5 justify-between opacity-50`,
            { backgroundColor: Colors.surfaceElevated },
          ]}
        >
          <View
            style={[
              tw`w-10 h-10 rounded-full items-center justify-center`,
              { backgroundColor: Colors.surface },
            ]}
          >
            <Ionicons
              name="trash-outline"
              size={20}
              color={Colors.textPrimary}
            />
          </View>
          <View>
            <Text
              style={[tw`text-base font-bold`, { color: Colors.textPrimary }]}
            >
              Clear Cache
            </Text>
            <Text
              style={[
                tw`text-[11px] font-medium mt-1`,
                { color: Colors.textSecondary },
              ]}
            >
              Wipe local storage.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
