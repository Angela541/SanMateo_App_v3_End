import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function InscripScreen({ onpres }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inscripciones</Text>

      <TouchableOpacity style={styles.button} onPress={onpres}>
        <Text style={styles.buttonText}>Inscripciones abiertas</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 20 },
  button: {
    backgroundColor: '#2E86DE',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 16 },
});
