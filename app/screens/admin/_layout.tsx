import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  faixa: {
    backgroundColor: "#44babc",
    height: 60,
  },
});

export default function Layout() {
  return <Tabs
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.faixa,
      tabBarActiveTintColor: '#fff',
      tabBarInactiveTintColor: '#e0f7f6',
    }}>
  <Tabs.Screen name="index" options={{ title: "Admin", tabBarIcon: ({color, size}) => (<MaterialIcons name="admin-panel-settings" size={size} color={color} />) }} />
  <Tabs.Screen name="cadastro" options={{ title: "Novo equipamento", tabBarIcon: ({color, size}) => (<MaterialIcons name="add-circle-outline" size={size} color={color} />) }} />
  </Tabs>;
}
