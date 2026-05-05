import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { StackNavigator } from "./StackNavigator";
import { AboutScreen } from "../screens/AboutScreen";
import { RootTabParamList } from "./typesNavigation";

const Tab = createBottomTabNavigator<RootTabParamList>();

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#4F46E5",
        tabBarInactiveTintColor: "#6B7280",
        headerStyle: { backgroundColor: "#4F46E5" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Tab.Screen
        name="Catalog"
        component={StackNavigator}
        options={{
          title: "Catálogo",
          headerShown: false,
          tabBarIcon: () => <Text>📋</Text>,
        }}
      />

      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: "Acerca de",
          tabBarIcon: () => <Text>ℹ️</Text>,
        }}
      />
    </Tab.Navigator>
  );
};