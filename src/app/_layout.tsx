import Ionicons from "@expo/vector-icons/Ionicons";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { useFonts } from "expo-font";
import * as Notifications from "expo-notifications";
import { useNavigation, useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { TouchableOpacity, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { useDeviceContext } from "twrnc";
import { Colors } from "../constants/Colors";
import tw from "../lib/tailwind";
import { setupNotifications } from "../services/notificationService";

export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

function HeaderMenuButton() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => navigation.dispatch({ type: "OPEN_DRAWER" })}
      style={tw`ml-4`}
    >
      <View
        style={[
          tw`rounded-full p-2`,
          { backgroundColor: `${Colors.background}` },
        ]}
      >
        <Ionicons name="menu" size={24} color={Colors.textPrimary} />
      </View>
    </TouchableOpacity>
  );
}

export default function RootLayout() {
  useDeviceContext(tw);
  const router = useRouter();
  const [loaded, error] = useFonts({
    Inter: require("../../assets/fonts/Inter-Variable.ttf"),
    ...Ionicons.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
      setupNotifications(); // Request permissions on boot
    }
  }, [loaded]);

  useEffect(() => {
    // Triggered when user TAPS the banner (Background deep-link)
    const backgroundSub = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const rideId = response.notification.request.content.data?.rideId;
        console.log("[Notification] Response received, rideId:", rideId);
        if (rideId) {
          router.navigate({
            pathname: "/",
            params: { incomingRideId: String(rideId) },
          });
        }
      },
    );

    // Handle cold start
    // NOTE: Notifications.getLastNotificationResponse() is deprecated. Use getLastNotificationResponse instead.
    const handleColdStart = () => {
      const response = Notifications.getLastNotificationResponse();
      if (response) {
        const rideId = response.notification.request.content.data?.rideId;
        console.log("[Notification] Cold start notification, rideId:", rideId);
        if (rideId && loaded) {
          setTimeout(() => {
            router.navigate({
              pathname: "/",
              params: { incomingRideId: String(rideId) },
            });
          }, 100);
        }
      }
    };

    if (loaded) {
      handleColdStart();
    }

    return () => {
      backgroundSub.remove();
    };
  }, [loaded, router]);

  // Foreground notification listener
  useEffect(() => {
    const foregroundSub = Notifications.addNotificationReceivedListener(
      (notification) => {
        const rideId = notification.request.content.data?.rideId;
        console.log("[Notification] Foreground received, rideId:", rideId);
        if (rideId) {
          router.navigate({
            pathname: "/",
            params: { incomingRideId: String(rideId) },
          });
        }
      },
    );

    return () => {
      foregroundSub.remove();
    };
  }, [router]);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={tw`flex-1`}>
      <BottomSheetModalProvider>
        <Drawer
          screenOptions={{
            headerTransparent: true,
            headerStyle: { backgroundColor: "transparent" },
            headerShadowVisible: false,
            headerTitle: "",
            headerLeft: () => <HeaderMenuButton />,
            drawerStyle: { backgroundColor: Colors.background },
            drawerActiveTintColor: Colors.textPrimary,
            drawerActiveBackgroundColor: Colors.brand,
            drawerInactiveTintColor: "#8E8E93",
          }}
        >
          <Drawer.Screen name="index" options={{ drawerLabel: "Map" }} />
          <Drawer.Screen
            name="test-mode"
            options={{ drawerLabel: "Developer Hub" }}
          />
          <Drawer.Screen
            name="+not-found"
            options={{ drawerItemStyle: { display: "none" } }}
          />
        </Drawer>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
