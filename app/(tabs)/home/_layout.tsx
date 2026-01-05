import { Stack } from "expo-router";
import { Text } from "react-native";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: () => (
          <Text style={{ color: "black", backgroundColor: "green" }}>
            Hello
          </Text>
        ),
        // unstable_headerRightItems: () => [
        //   {
        //     type: "button",
        //     label: "",
        //     onPress: () => {},
        //     icon: { type: "sfSymbol", name: "gear" },
        //   },
        // ],
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}
