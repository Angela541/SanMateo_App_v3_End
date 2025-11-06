import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FormularioInscripcion from '../components/FormularioInscripcion';
import TabBar from '../components/TabBar';

export default function FormularioScreen({ onHome, onCatalog, onLogout }) {
  return (
    <View style={styles.container}>
      {/* 🔹 Flecha superior para regresar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onHome} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
      </View>

      {/* 🔹 Contenido con scroll */}
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}>
        <FormularioInscripcion />
      </ScrollView>

      {/* 🔹 Barra inferior */}
      <TabBar
        active="formulario"
        onHome={onHome}
        onCatalog={onCatalog}
        onLogout={onLogout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50, // espacio superior para evitar el notch
    paddingHorizontal: 15,
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 4,
  },
});
