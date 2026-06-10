import Ionicons from "@expo/vector-icons/Ionicons";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Colors } from "../../constants/Colors";
import tw from "../../lib/tailwind";
import { CounterOfferPayload } from "../../types/ride.types";

const STEP = 100;
const QUICK_ADD_AMOUNTS = [500, 1000, 2000];
const NOTE_PRESETS = [
  "Traffic is heavy",
  "Long pickup distance",
  "Late night rate",
];

const PRESET_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  "Traffic is heavy": "time-outline",
  "Long pickup distance": "car-outline",
  "Late night rate": "moon-outline",
};

interface CounterOfferSheetProps {
  visible: boolean;
  originalFare: number;
  currency: string;
  rideId: string;
  onDismiss: () => void;
  onSubmit: (payload: CounterOfferPayload) => void;
}

export const CounterOfferSheet = ({
  visible,
  originalFare,
  currency,
  rideId,
  onDismiss,
  onSubmit,
}: CounterOfferSheetProps) => {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // Adjusted snap height to dynamically accommodate the reason section when active
  const snapPoints = useMemo(() => ["62%"], []);

  const [counterFare, setCounterFare] = useState(originalFare);
  const [note, setNote] = useState("");
  const fareScale = useSharedValue(1);

  // Sync fare when ride changes
  useEffect(() => {
    setCounterFare(originalFare);
  }, [originalFare]);

  // Present / dismiss based on visible prop
  useEffect(() => {
    if (visible) {
      bottomSheetModalRef.current?.present();
    } else {
      bottomSheetModalRef.current?.dismiss();
    }
  }, [visible]);

  // Dynamic elastic scaling spring on price increment
  useEffect(() => {
    fareScale.value = withSpring(1.08, { damping: 10, stiffness: 220 }, () => {
      fareScale.value = withSpring(1);
    });
  }, [counterFare, fareScale]);

  const animatedFareStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fareScale.value }],
  }));

  const handleDecrement = useCallback(() => {
    setCounterFare((prev) => {
      const nextFare = Math.max(prev - STEP, originalFare);
      if (nextFare === originalFare) {
        setNote("");
      }
      return nextFare;
    });
    Haptics.selectionAsync();
  }, [originalFare]);

  const handleIncrement = useCallback(() => {
    setCounterFare((prev) => prev + STEP);
    Haptics.selectionAsync();
  }, []);

  const handleQuickAdd = useCallback(
    (amount: number) => {
      setCounterFare((prev) => Math.max(prev + amount, originalFare));
      Haptics.selectionAsync();
    },
    [originalFare],
  );

  const handleNotePreset = useCallback(
    (preset: string) => {
      setNote(note === preset ? "" : preset);
      Haptics.selectionAsync();
    },
    [note],
  );

  // ─── Backdrop ─────────────────────────────────────────
  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.65}
        pressBehavior="close"
      />
    ),
    [],
  );

  if (!visible) return null;

  const isMinusDisabled = counterFare <= originalFare;
  const isSubmitDisabled = counterFare === originalFare && !note.trim();

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      name="counter-offer"
      index={0}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enablePanDownToClose={true}
      enableOverDrag={true}
      detached={true}
      bottomInset={26}
      backdropComponent={renderBackdrop}
      backgroundStyle={{
        backgroundColor: Colors.background,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: "rgba(30, 41, 59, 0.8)",
      }}
      handleIndicatorStyle={{
        backgroundColor: Colors.mapRoadBorder,
        width: 48,
      }}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      style={{ marginHorizontal: 16 }}
      onChange={(index: number) => {
        if (index === -1) {
          onDismiss();
        }
      }}
    >
      <BottomSheetView style={tw`flex-1 px-6 pb-8 pt-2 h-full`}>
        {/* HEADER SECTION */}
        <View style={tw`flex-row justify-between items-center mb-10`}>
          <Text style={tw`text-xl font-black text-textPrimary tracking-tight`}>
            Counter Offer
          </Text>
          <TouchableOpacity
            onPress={() => {
              Haptics.selectionAsync();
              onDismiss();
            }}
            activeOpacity={0.7}
            style={[
              tw`p-2 rounded-full border border-slate-800/80`,
              { backgroundColor: Colors.surfaceElevated },
            ]}
          >
            <Ionicons
              name="close-outline"
              size={18}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* FARE ADJUSTMENT STEPPER */}
        <View style={tw`flex-row items-center justify-between mb-10`}>
          {/* Stepper Minus */}
          <TouchableOpacity
            onPress={handleDecrement}
            disabled={isMinusDisabled}
            activeOpacity={0.8}
            style={tw.style(
              `w-15 h-15 rounded-full items-center justify-center border shadow-sm`,
              isMinusDisabled
                ? `border-slate-800 bg-slate-900/60 opacity-50`
                : `border-slate-800 bg-slate-800`,
            )}
          >
            <Ionicons
              name="remove-outline"
              size={26}
              color={isMinusDisabled ? Colors.textTertiary : Colors.textPrimary}
            />
          </TouchableOpacity>

          {/* Stepper Price Value */}
          <Animated.View
            style={[
              { alignItems: "center", justifyContent: "center", minWidth: 150 },
              animatedFareStyle,
            ]}
          >
            <Text
              style={tw`text-[38px] font-black tracking-tight text-textPrimary`}
            >
              {currency}
              {counterFare.toLocaleString()}
            </Text>
            <Text
              style={tw`text-xs text-textSecondary font-bold uppercase tracking-widest mt-1.5`}
            >
              Original Fare: {currency}
              {originalFare.toLocaleString()}
            </Text>
          </Animated.View>

          {/* Stepper Plus */}
          <TouchableOpacity
            onPress={handleIncrement}
            activeOpacity={0.8}
            style={[
              tw`w-15 h-15 rounded-full items-center justify-center border shadow-md border-slate-800 bg-slate-800`,
            ]}
          >
            <Ionicons name="add-outline" size={26} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* QUICK ADD */}
        <View style={tw`flex-row gap-3 mb-8`}>
          {QUICK_ADD_AMOUNTS.map((amount) => {
            return (
              <TouchableOpacity
                key={`quick-add-${amount}`}
                onPress={() => handleQuickAdd(amount)}
                activeOpacity={0.85}
                style={[
                  tw`flex-1 py-3 rounded-lg items-center justify-center border border-slate-700/60 shadow-sm`,
                  { backgroundColor: Colors.surfaceElevated },
                ]}
              >
                <Text style={tw`text-textPrimary text-xs font-black`}>
                  +{currency}
                  {amount.toLocaleString()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* JUSTIFICATION NOTE */}
        {counterFare > originalFare && (
          <View style={tw`gap-3 mb-8`}>
            <Text
              style={tw`text-[10px] text-textSecondary uppercase tracking-widest font-black`}
            >
              Reason (optional)
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={tw`gap-2.5 pr-6`}
            >
              {NOTE_PRESETS.map((preset) => {
                const isSelected = note === preset;
                const iconName =
                  PRESET_ICONS[preset] || "chatbubble-ellipses-outline";

                return (
                  <TouchableOpacity
                    key={`note-${preset}`}
                    onPress={() => handleNotePreset(preset)}
                    activeOpacity={0.85}
                    style={tw.style(
                      `flex-row items-center px-4 py-2.5 rounded-lg border transition-all`,
                      isSelected
                        ? `border-success/40 bg-success/10`
                        : `border-slate-800 bg-surfaceElevated`,
                    )}
                  >
                    <Ionicons
                      name={iconName}
                      size={14}
                      color={isSelected ? Colors.success : Colors.textSecondary}
                      style={tw`mr-2`}
                    />
                    <Text
                      style={tw.style(
                        `text-xs font-bold`,
                        isSelected ? `text-success` : `text-textSecondary`,
                      )}
                    >
                      {preset}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        {/* ACTION SUBMIT */}
        <View style={tw`mt-auto`}>
          <TouchableOpacity
            onPress={() => {
              if (isSubmitDisabled) return;
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success,
              );
              onSubmit({
                rideId,
                originalFare,
                counterFare,
                note: note.trim() || undefined,
              });
            }}
            disabled={isSubmitDisabled}
            activeOpacity={0.85}
            style={tw.style(
              `py-4 rounded-2xl items-center shadow-md border border-slate-700/80`,
              !isSubmitDisabled && `bg-success border-success`,
            )}
          >
            <Text
              style={tw.style(
                `text-base font-black tracking-wide`,
                isSubmitDisabled ? `text-textTertiary` : `text-white`,
              )}
            >
              Send Counter Offer
            </Text>
          </TouchableOpacity>
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
};
