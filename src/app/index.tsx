import tw from "@/lib/tailwind";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View style={tw`flex-1 items-center justify-center bg-red-500`}>
      <Text style={tw`text-2xl font-inter`}>index</Text>
    </View>
  );
}
