import Ionicons from "@expo/vector-icons/Ionicons";
import { useFonts } from "expo-font";
import { Drawer } from "expo-router/drawer";
import * as SplashScreen from "expo-splash-screen";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";
import "react-native-reanimated";
import { useDeviceContext } from "twrnc";
import tw from "../lib/tailwind";

export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useDeviceContext(tw);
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
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={tw`flex-1`}>
      <BottomSheetModalProvider>
        <Drawer>
          <Drawer.Screen
            name="index"
            options={{
              drawerLabel: "Home",
              title: "Home",
            }}
          />
          <Drawer.Screen
            name="test-mode"
            options={{
              drawerLabel: "Test Mode",
              title: "Test Mode",
            }}
          />
          <Drawer.Screen
            name="+not-found"
            options={{
              drawerItemStyle: { display: "none" },
            }}
          />
        </Drawer>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
