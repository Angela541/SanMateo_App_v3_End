import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Inscripciones({ titulo, descripcion, onPress }) {
  return (
    <View style={s.container}>
      <Text style={s.titulo}>{titulo}</Text>
      <Text style={s.descripcion}>{descripcion}</Text>

      <TouchableOpacity style={s.boton} onPress={onPress}>
        <Text style={s.textoBoton}>Inscripciones abiertas</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    backgroundColor: '#E0F2FE',
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 4,
    textAlign: 'center',
  },
  descripcion: {
    fontSize: 14,
    color: '#1E40AF',
    marginBottom: 10,
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  textoBoton: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
