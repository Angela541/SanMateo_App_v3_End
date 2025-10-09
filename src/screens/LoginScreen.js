import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Image, Keyboard
} from "react-native";
import { API } from "../config.js";
import { fetchJSON } from "../lib/net.js";

export default function LoginScreen({ onSuccess, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function doLogin() {
    if (!email || !password) {
      alert("Por favor ingresa tu correo Usuario y contraseña.");
      return;
    }
    setBusy(true); Keyboard.dismiss();
    try {
      const { response, json } = await fetchJSON(API.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ email, password })
      });
      if (response.ok && json?.success) {
        onSuccess?.(json);
      } else {
        alert(json?.message || "Credenciales inválidas.");
      }
    } catch (e) {
      alert(e?.message || "No se pudo conectar con el servidor.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/victimas_sf.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Ingreso Usuario</Text>
      <Text style={styles.subtitle}>Plataforma oficial del Gobierno de Colombia</Text>

      <TextInput
        placeholder="Correo Usuario"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        returnKeyType="next"
      />
      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={doLogin}
        blurOnSubmit={true}
      />

      <TouchableOpacity
        onPress={doLogin}
        style={[styles.button, busy && { opacity: 0.7 }]}
        disabled={busy}
      >
        <Text style={styles.buttonText}>
          {busy ? "Validando…" : "Ingresar"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onRegister} style={styles.register}>
        <Text style={styles.registerText}>Crear cuenta nueva</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 350,
    height: 350,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0A3D62",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#0A3D62",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    elevation: 2,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  register: {
    marginTop: 16,
    alignSelf: "center",
  },
  registerText: {
    color: "#1F2937",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
