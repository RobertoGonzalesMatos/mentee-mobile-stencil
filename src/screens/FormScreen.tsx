// src/screens/FormScreen.tsx
// Concept: controlled TextInput, basic validation, and showing an Alert.

import React, { useState } from "react";
import {
  Alert,
  Button,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const FormScreen: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert("Validation", "Please enter your name.");
      return;
    }
    if (!email.includes("@")) {
      Alert.alert("Validation", "Please enter a valid email address.");
      return;
    }
    Alert.alert("Success", `Thanks ${name}! We saved your email: ${email}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>✏️ Simple Form</Text>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Jane Doe"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="jane@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View style={{ marginTop: 20 }}>
          <Button title="Submit" onPress={handleSubmit} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default FormScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  inner: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 16 },
  label: { fontSize: 16, marginBottom: 4, marginTop: 12 },
  input: {
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  hint: {
    marginTop: 24,
    fontSize: 13,
    color: "#666",
  },
});
