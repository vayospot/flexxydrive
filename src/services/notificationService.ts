import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Notifications for when the app is IN THE FOREGROUND.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: false,
    shouldShowBanner: false, // Hides the banner
    shouldShowList: false, // Hides from notification center
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function setupNotifications() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("ride-requests", {
      name: "Ride Requests",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#10B981",
    });
  }

  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

export async function scheduleRideNotification(
  rideId: string,
  seconds: number = 5,
) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "New Ride Request",
      body: "Tap to view pickup details and fare.",
      data: { rideId },
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      channelId: "ride-requests",
    },
  });
}
