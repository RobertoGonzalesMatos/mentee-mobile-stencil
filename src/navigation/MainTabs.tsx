import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import CounterScreen from "../screens/CounterScreen";
import FormScreen from "../screens/FormScreen";
import ApiScreen from "../screens/ApiScreen";
import SettingsScreen from "../screens/SettingsScreen";

export type RootTabParamList = {
  Home: undefined;
  Counter: undefined;
  Form: undefined;
  API: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Home") iconName = "home";
          if (route.name === "Counter") iconName = "add-circle";
          if (route.name === "Form") iconName = "create";
          if (route.name === "API") iconName = "cloud-download";
          if (route.name === "Settings") iconName = "settings";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerTitleAlign: "center",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Counter" component={CounterScreen} />
      <Tab.Screen name="Form" component={FormScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;
