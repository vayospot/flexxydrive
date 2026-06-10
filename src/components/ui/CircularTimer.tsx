import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState } from "react";
import { Platform, Text, View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { Colors } from "../../constants/Colors";
import tw from "../../lib/tailwind";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const RADIUS = 22;
const STROKE = 4.5;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SIZE = (RADIUS + STROKE) * 2;

interface CircularTimerProps {
  duration: number;
  onExpire: () => void;
}

export const CircularTimer = ({ duration, onExpire }: CircularTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const progress = useSharedValue(1);
  const pulseScale = useSharedValue(1);
  const expiredRef = useRef(false);

  useEffect(() => {
    if (duration <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        if (prev <= 6) {
          if (Platform.OS === "ios") {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          pulseScale.value = withSequence(
            withTiming(1.3, { duration: 150 }),
            withTiming(1, { duration: 150 }),
          );
        }
        return prev - 1;
      });
    }, 1000);

    progress.value = withTiming(0, {
      duration: duration * 1000,
      easing: Easing.linear,
    });

    return () => {
      clearInterval(interval);
      cancelAnimation(progress);
      cancelAnimation(pulseScale);
    };
  }, [duration]);

  useEffect(() => {
    if (timeLeft === 0 && !expiredRef.current) {
      expiredRef.current = true;
      setTimeout(() => {
        onExpire();
      }, 0);
    }
  }, [timeLeft, onExpire]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
    stroke: progress.value < 0.33 ? Colors.danger : Colors.success,
  }));

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  return (
    <Animated.View
      style={[tw`items-center justify-center shadow-lg`, containerStyle]}
    >
      <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        {/* Background track circle */}
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke="rgba(30, 41, 59, 0.6)"
          strokeWidth={STROKE}
          fill="transparent"
        />
        {/* Foreground dynamic running circle */}
        <AnimatedCircle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          fill="transparent"
          strokeDasharray={CIRCUMFERENCE}
          animatedProps={animatedProps}
          strokeLinecap="round"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <View style={tw`absolute`}>
        <Text
          style={tw.style(`font-extrabold text-[15px]`, {
            color: timeLeft <= 5 ? Colors.danger : Colors.textPrimary,
          })}
        >
          {timeLeft}
        </Text>
      </View>
    </Animated.View>
  );
};
