// src/screens/SettingsScreen.tsx
// Concept: Switch components, simple "preferences"-like state.

import React, { useState } from "react";
import {
  StyleSheet,
  Switch,
  Text,
  View,
  ScrollView,
  Platform,
} from "react-native";

const SettingsScreen: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<boolean>(true);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>⚙️ Settings</Text>
      <Text style={styles.subtitle}>
        These values only live in memory for now, but in real apps you might
        save them to AsyncStorage or a backend.
      </Text>

      <View style={styles.item}>
        <View style={styles.itemText}>
          <Text style={styles.itemTitle}>Dark mode (demo only)</Text>
          <Text style={styles.itemSubtitle}>
            Toggle to pretend the app is in dark mode.
          </Text>
        </View>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          thumbColor={Platform.OS === "android" ? "#fff" : undefined}
        />
      </View>

      <View style={styles.item}>
        <View style={styles.itemText}>
          <Text style={styles.itemTitle}>Notifications</Text>
          <Text style={styles.itemSubtitle}>
            Toggle whether you want to receive notifications.
          </Text>
        </View>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          thumbColor={Platform.OS === "android" ? "#fff" : undefined}
        />
      </View>

      <Text style={styles.hint}>
        Exercise: show a message at the bottom that changes depending on the
        darkMode / notifications values.
      </Text>
    </ScrollView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 16 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  itemText: { flex: 1, marginRight: 12 },
  itemTitle: { fontSize: 16, fontWeight: "600" },
  itemSubtitle: { fontSize: 13, color: "#666", marginTop: 4 },
  hint: { marginTop: 16, fontSize: 13, color: "#666" },
});
