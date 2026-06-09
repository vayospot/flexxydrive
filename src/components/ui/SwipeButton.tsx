import * as Haptics from "expo-haptics";
import { Platform, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { Colors } from "../../constants/Colors";
import tw from "../../lib/tailwind";

const BUTTON_WIDTH = 320;
const BUTTON_HEIGHT = 64;
const HANDLE_SIZE = 56;
const SWIPE_THRESHOLD = BUTTON_WIDTH - HANDLE_SIZE - 8;

interface SwipeButtonProps {
  onAccept: () => void;
}

export const SwipeButton = ({ onAccept }: SwipeButtonProps) => {
  const translateX = useSharedValue(0);
  const accepted = useSharedValue(false);

  const triggerHaptic = () => {
    if (Platform.OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  };

  const triggerSuccess = () => {
    if (Platform.OS === "ios") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      if (accepted.value) return;
      translateX.value = Math.max(
        0,
        Math.min(event.translationX, SWIPE_THRESHOLD),
      );
    })
    .onEnd(() => {
      if (accepted.value) return;

      if (translateX.value > SWIPE_THRESHOLD - 20) {
        accepted.value = true;
        translateX.value = withSpring(SWIPE_THRESHOLD, {
          damping: 30,
          stiffness: 400,
        });
        scheduleOnRN(triggerSuccess);
        scheduleOnRN(onAccept);
      } else {
        translateX.value = withSpring(0, {
          damping: 20,
          stiffness: 300,
        });
        scheduleOnRN(triggerHaptic);
      }
    });

  const handleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: translateX.value + HANDLE_SIZE,
  }));

  return (
    <View
      style={tw.style(
        `rounded-full overflow-hidden justify-center w-[${BUTTON_WIDTH}px] h-16`,
        { backgroundColor: Colors.background },
      )}
    >
      <Animated.View
        style={[
          tw`absolute left-0 top-0 bottom-0 rounded-full`,
          { backgroundColor: Colors.success },
          progressStyle,
        ]}
      />

      <Text
        style={tw`text-center font-bold text-[15px] tracking-widest z-10 text-textPrimary`}
      >
        SWIPE TO ACCEPT
      </Text>

      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            tw`absolute left-1 w-14 h-14 rounded-full items-center justify-center bg-white shadow-md z-20`,
            handleStyle,
          ]}
        >
          <Text style={tw`text-success text-2xl font-bold`}>›</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};
