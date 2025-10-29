// ✅ FormularioScreen.js corregido
import React from 'react';
import { View } from 'react-native';
import FormularioInscripcion from '../components/FormularioInscripcion';

export default function FormularioScreen({ onBack }) {
  return (
    <View style={{ flex: 1 }}>
      <FormularioInscripcion onBack={onBack} />
    </View>
  );
}
