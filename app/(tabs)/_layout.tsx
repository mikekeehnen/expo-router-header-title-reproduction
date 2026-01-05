import {
  NativeTabs,
  NativeTabsTriggerLabel,
  NativeTabsTriggerIcon,
} from "expo-router/unstable-native-tabs";

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="home">
        <NativeTabsTriggerLabel>Home</NativeTabsTriggerLabel>
        <NativeTabsTriggerIcon
          sf="house.fill"
          drawable="custom_android_drawable"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="about">
        <NativeTabsTriggerIcon
          sf="person"
          drawable="custom_settings_drawable"
        />
        <NativeTabsTriggerLabel>Settings</NativeTabsTriggerLabel>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
