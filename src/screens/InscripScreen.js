import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import Inscripciones from "../components/Inscripciones"; // Asegúrate que la ruta sea correcta

export default function InscripScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Inscripciones
        titulo="Inscripción a convocatorias 2025"
        descripcion="Postúlate a programas de vivienda, alimentación, salud, educación y bonos alimentarios."
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
});