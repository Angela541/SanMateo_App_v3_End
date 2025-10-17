import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Linking } from 'react-native';

export default function Hamburger({ onHome, onCatalog, onLogout, onProfile, onInscripciones }) {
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

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onCatalog?.(); }}>
            <Text style={s.buttonText}>⇨ Catálogo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onProfile?.(); }}>
            <Text style={s.buttonText}>⚙ Mi Perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onInscripciones?.(); }}>
            <Text style={s.buttonText}>✎ Inscripciones</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.button} onPress={() => Linking.openURL('https://tusitio.com/ayuda')}>
            <Text style={s.buttonText}>? Ayuda</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.button} onPress={() => { setOpen(false); onLogout?.(); }}>
            <Text style={s.buttonText}>⎋ Salir</Text>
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