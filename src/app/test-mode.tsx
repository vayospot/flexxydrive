import tw from "@/lib/tailwind";
import { Text, View } from "react-native";

export default function TestMode() {
  return (
    <View style={tw`flex-1 items-center justify-center bg-black`}>
      <Text style={tw`text-2xl font-inter text-white`}>Test Mode</Text>
    </View>
  );
}