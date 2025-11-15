// src/screens/CounterScreen.tsx
// Concept: useState for local state, and Button press handlers.

import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const CounterScreen: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>➕ Counter</Text>
      <Text style={styles.text}>Current value:</Text>
      <Text style={styles.count}>{count}</Text>

      <View style={styles.buttonsRow}>
        <Button title="-1" onPress={() => setCount((c) => c - 1)} />
        <View style={{ width: 12 }} />
        <Button title="+1" onPress={() => setCount((c) => c + 1)} />
      </View>

      <View style={{ marginTop: 12 }}>
        <Button title="Reset" color="#888" onPress={() => setCount(0)} />
      </View>
    </View>
  );
};

export default CounterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 16 },
  text: { fontSize: 16 },
  count: { fontSize: 48, fontWeight: "700", marginVertical: 8 },
  buttonsRow: {
    flexDirection: "row",
    marginTop: 12,
  },
  hint: {
    marginTop: 16,
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
});
