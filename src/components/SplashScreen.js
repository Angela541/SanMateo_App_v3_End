import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, Image, StyleSheet, TouchableOpacity } from "react-native";
import { API } from "../config.js";
import { fetchJSON } from "../lib/net.js";

export default function SplashScreen({ onClose, onDiag }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await fetchJSON(API.SPLASH);
      } catch (e) {
        setError(`Servicio no disponible: ${e?.message || 'sin detalle'}`);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false };
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/victimas_sf.png")} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Gobierno de Colombia</Text>
      <Text style={styles.subtitle}>Iniciando plataforma institucional</Text>
      {loading && <ActivityIndicator size="small" color="#0A3D62" style={{ marginTop: 12 }} />}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.primaryButton} onPress={onClose}>
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={onDiag}>
          <Text style={styles.buttonText}>Diagnóstico</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 240,
    height: 240,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0A3D62",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#4B5563",
    marginBottom: 12,
    textAlign: "center",
  },
  error: {
    color: "#B91C1C",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 16,
    marginTop: 24,
  },
  primaryButton: {
    backgroundColor: "#0A3D62",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 2,
  },
  secondaryButton: {
    backgroundColor: "#6B7280",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 2,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 15,
  },
});