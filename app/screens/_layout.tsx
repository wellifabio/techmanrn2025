import { Stack } from "expo-router";

export default function Layout() {
  return <Stack
    screenOptions={{
      headerShown: false
    }}>
    <Stack.Screen name="index" options={{ title: "Home Comum" }} />
    <Stack.Screen name="admin" options={{ title: "Home Administrador" }} />
  </Stack>;
}
