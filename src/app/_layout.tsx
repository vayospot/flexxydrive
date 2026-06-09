import { Stack } from "expo-router";
import { useDeviceContext } from "twrnc";
import tw from "../lib/tailwind";

export default function RootLayout() {
  useDeviceContext(tw);
  return <Stack />;
}
