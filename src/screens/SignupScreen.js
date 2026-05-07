import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import api from "../api/client";

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    await api.post("/auth/signup", { email, password });
    alert("Account Created!");
    navigation.navigate("Login");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} style={{ borderWidth: 1 }} />
      <Text>Password</Text>
      <TextInput secureTextEntry value={password} onChangeText={setPassword} style={{ borderWidth: 1 }} />
      <Button title="Create Account" onPress={register} />
    </View>
  );
}
