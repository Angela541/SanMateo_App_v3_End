import React from 'react';
import { View, StyleSheet } from 'react-native';
import productos from './productos.json';
import ProductCard from './ProductCard';

export default function ProgramaGrid() {
  return (
    <View style={styles.wrapper}>
      {/* Fila 1: Vivienda + Salud */}
      <View style={styles.row}>
        <ProductCard item={productos[0]} onPress={(data) => console.log('Presionado:', data)} />
        <ProductCard item={productos[1]} onPress={(data) => console.log('Presionado:', data)} />
      </View>

      {/* Fila 2: Nutrición + Becas */}
      <View style={styles.row}>
        <ProductCard item={productos[3]} onPress={(data) => console.log('Presionado:', data)} />
        <ProductCard item={productos[2]} onPress={(data) => console.log('Presionado:', data)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
});