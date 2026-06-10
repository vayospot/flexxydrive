import Ionicons from "@expo/vector-icons/Ionicons";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import { Platform, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { Colors } from "../../constants/Colors";
import tw from "../../lib/tailwind";

const BUTTON_HEIGHT = 64;
const HANDLE_SIZE = 54;

interface SwipeButtonProps {
  onAccept: () => void;
}

export const SwipeButton = ({ onAccept }: SwipeButtonProps) => {
  const [containerWidth, setContainerWidth] = useState(0);
  const translateX = useSharedValue(0);
  const accepted = useSharedValue(false);

  // Track haptic tick states across worklets
  const nextTickThreshold = useSharedValue(0.25);

  const swipeThreshold =
    containerWidth > 0 ? containerWidth - HANDLE_SIZE - 10 : 250;

  const triggerLightHaptic = () => {
    if (Platform.OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const triggerSuccessHaptic = () => {
    if (Platform.OS === "ios") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      if (accepted.value || containerWidth === 0) return;

      const rawTranslate = Math.max(
        0,
        Math.min(event.translationX, swipeThreshold),
      );
      translateX.value = rawTranslate;

      const progress = rawTranslate / swipeThreshold;

      // Haptic triggers at sliding increments (25%, 50%, 75%)
      if (
        progress > nextTickThreshold.value &&
        nextTickThreshold.value <= 0.75
      ) {
        scheduleOnRN(triggerLightHaptic);
        nextTickThreshold.value += 0.25;
      } else if (
        progress < nextTickThreshold.value - 0.25 &&
        nextTickThreshold.value > 0.25
      ) {
        scheduleOnRN(triggerLightHaptic);
        nextTickThreshold.value -= 0.25;
      }
    })
    .onEnd(() => {
      if (accepted.value) return;

      // Reset threshold markers
      nextTickThreshold.value = 0.25;

      if (translateX.value > swipeThreshold - 24) {
        accepted.value = true;
        translateX.value = withSpring(swipeThreshold, {
          damping: 30,
          stiffness: 400,
        });
        scheduleOnRN(triggerSuccessHaptic);
        scheduleOnRN(onAccept);
      } else {
        translateX.value = withSpring(0, {
          damping: 22,
          stiffness: 350,
        });
        scheduleOnRN(triggerLightHaptic);
      }
    });

  const handleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: translateX.value + HANDLE_SIZE,
  }));

  const textOpacity = useSharedValue(0.4);
  useEffect(() => {
    textOpacity.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.bezier(0.25, 1, 0.5, 1) }),
      -1,
      true,
    );
  }, []);

  const animatedTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  return (
    <View
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
      style={[
        tw`w-full rounded-2xl overflow-hidden justify-center relative border border-slate-800/80 shadow-inner`,
        { backgroundColor: Colors.background, height: BUTTON_HEIGHT },
      ]}
    >
      {/* Background tracking color */}
      <Animated.View
        style={[
          tw`absolute left-0 top-0 bottom-0 right-0 rounded-2xl`,
          { backgroundColor: Colors.success },
          progressStyle,
        ]}
      />

      <Animated.View
        style={[tw`self-center z-10 flex-row items-center`, animatedTextStyle]}
      >
        <Text
          style={tw`text-center font-extrabold text-[14px] tracking-widest text-textPrimary uppercase mr-1`}
        >
          Swipe to Accept
        </Text>
        <Text style={tw`text-textPrimary/80 text-sm font-semibold`}>››</Text>
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            tw`absolute left-1.5 rounded-xl items-center justify-center bg-white shadow-xl z-20`,
            { width: HANDLE_SIZE, height: HANDLE_SIZE },
            handleStyle,
          ]}
        >
          <Ionicons
            name="chevron-forward-outline"
            size={24}
            color={Colors.success}
          />
        </Animated.View>
      </GestureDetector>
    </View>
  );
};
