import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function FormularioInscripcion({ onBack }) {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [tipoDocumento, setTipoDocumento] = useState('');
  const [numeroDocumento, setNumeroDocumento] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [nacionalidad, setNacionalidad] = useState('');
  const [departamento, setDepartamento] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [barrio, setBarrio] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [programa, setPrograma] = useState('');

  const handleSubmit = async () => {
    const datos = {
      nombre,
      apellido,
      tipoDocumento,
      numeroDocumento,
      fechaNacimiento,
      nacionalidad,
      departamento,
      ciudad,
      barrio,
      telefono,
      correo,
      programa,
    };

    try {
      const response = await fetch("https://c1f8b6c8-b2ef-4a6c-a331-ff9cc689560e-00-22gyc9exall1t.kirk.replit.dev:3000/inscripciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      const result = await response.json();
      if (result.success) {
        Alert.alert("✅ Envío exitoso", result.message);
      } else {
        Alert.alert("⚠️ Error", result.message);
      }
    } catch (error) {
      console.error("Error enviando inscripción:", error);
      Alert.alert("❌ Error", "No se pudo enviar la inscripción");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Formulario de Inscripción</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombres completos"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Apellidos"
        value={apellido}
        onChangeText={setApellido}
      />

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Tipo de Documento</Text>
        <Picker
          selectedValue={tipoDocumento}
          onValueChange={(itemValue) => setTipoDocumento(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Seleccione..." value="" />
          <Picker.Item label="Cédula de Ciudadanía" value="CC" />
          <Picker.Item label="Tarjeta de Identidad" value="TI" />
          <Picker.Item label="Cédula de Extranjería" value="CE" />
          <Picker.Item label="Pasaporte" value="PA" />
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Número de documento"
        keyboardType="numeric"
        value={numeroDocumento}
        onChangeText={setNumeroDocumento}
      />

      <TextInput
        style={styles.input}
        placeholder="Fecha de nacimiento (DD/MM/AAAA)"
        value={fechaNacimiento}
        onChangeText={setFechaNacimiento}
      />

      <TextInput
        style={styles.input}
        placeholder="Nacionalidad"
        value={nacionalidad}
        onChangeText={setNacionalidad}
      />

      <TextInput
        style={styles.input}
        placeholder="Departamento"
        value={departamento}
        onChangeText={setDepartamento}
      />

      <TextInput
        style={styles.input}
        placeholder="Ciudad"
        value={ciudad}
        onChangeText={setCiudad}
      />

      <TextInput
        style={styles.input}
        placeholder="Barrio"
        value={barrio}
        onChangeText={setBarrio}
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        keyboardType="phone-pad"
        value={telefono}
        onChangeText={setTelefono}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        keyboardType="email-address"
        value={correo}
        onChangeText={setCorreo}
      />

      <TextInput
        style={styles.input}
        placeholder="Programa al que desea inscribirse"
        value={programa}
        onChangeText={setPrograma}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>

      {onBack && (
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Volver</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginLeft: 10,
    marginTop: 5,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  button: {
    backgroundColor: '#10B981',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  backButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#1E3A8A',
    fontWeight: 'bold',
  },
});
