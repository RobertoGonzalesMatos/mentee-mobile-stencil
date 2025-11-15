// src/screens/HomeScreen.tsx
// Purpose: Explain what this project is and what each tab teaches.
// This is like an in-app README for your mentees.

import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const HomeScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>👋 Expo + TypeScript Demo</Text>

      <Text style={styles.paragraph}>
        This is a small stencil I made for you guys to have basic functionality
        for a mobile app!
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🏠 Home</Text>
        <Text style={styles.cardText}>This is just a general page</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>➕ Counter</Text>
        <Text style={styles.cardText}>
          Uses React state ({"`useState`"}) and handle button presses to update
          the UI.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>✏️ Form</Text>
        <Text style={styles.cardText}>
          Shows text inputs, controlled components, simple validation, and how
          to show messages with alerts.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>⚙️ Settings</Text>
        <Text style={styles.cardText}>
          Shows toggles and local app preferences using {"`Switch`"} and state.
          You can imagine saving these to storage later.
        </Text>
      </View>

      <Text style={styles.footer}>
        Open <Text style={styles.code}>src/screens</Text> to explore each
        example. Try modifying text, styles, or logic and watch the app update
        instantly.
      </Text>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  paragraph: {
    fontSize: 16,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: "#333",
  },
  footer: {
    marginTop: 20,
    fontSize: 13,
    color: "#666",
  },
  code: {
    fontFamily: "Menlo",
    fontWeight: "600",
  },
});
