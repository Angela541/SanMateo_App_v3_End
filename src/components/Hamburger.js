import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';

export default function Hamburger({ onHome, onProgramas, onLogout, onProfile, onInscripciones }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TouchableOpacity onPress={() => setOpen(true)} style={s.icon} accessibilityLabel="Abrir menú">
        <Text style={{ fontSize: 22 }}>☰</Text>
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade">
        <TouchableOpacity style={s.backdrop} onPress={() => setOpen(false)} />
        <View style={s.sheet}>
          <Text style={s.title}>Menú</Text>

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onHome?.(); }}>
            <Text style={s.buttonText}>⌂ Inicio</Text>
          </TouchableOpacity>

          {/* ✅ ESTE BOTÓN AHORA VA A PROGRAMAS */}
          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onProgramas?.(); }}>
            <Text style={s.buttonText}>⇨ Programas</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onInscripciones?.(); }}>
            <Text style={s.buttonText}>✎ Inscripciones</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onLogout?.(); }}>
            <Text style={s.buttonText}>⎋ Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  icon: {
    padding: 8,
  },
  backdrop: {
    flex: 1,
    backgroundColor: '#0006',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 240,
    backgroundColor: '#fff',
    paddingTop: 48,
    paddingHorizontal: 12,
    elevation: 6,
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 16,
    color: '#111',
  },
  button: {
    backgroundColor: '#f9fafb',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
});
