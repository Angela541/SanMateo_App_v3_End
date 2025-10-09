import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const Inscripciones = ({ titulo, descripcion }) => {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nombre, setNombre] = useState('');
  const [tipoDocumento, setTipoDocumento] = useState('');
  const [documento, setDocumento] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [programa, setPrograma] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [nacionalidad, setNacionalidad] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [departamento, setDepartamento] = useState('');

  const handleSubmit = async () => {
    if (
      !nombre ||
      !tipoDocumento ||
      !documento ||
      !correo ||
      !telefono ||
      !programa ||
      !fechaNacimiento ||
      !nacionalidad ||
      !ciudad ||
      !departamento
    ) {
      Alert.alert('Campos incompletos', 'Por favor completa todos los campos.');
      return;
    }

    const payload = {
      programa,
      estado: 'pendiente',
      datos_personales: {
        nombres: nombre,
        tipo_documento: tipoDocumento,
        documento,
        correo,
        telefono,
        fecha_nacimiento: fechaNacimiento,
        nacionalidad,
        ciudad,
        departamento,
      },
    };

    try {
      const res = await fetch(
        'https://c1f8b6c8-b2ef-4a6c-a331-ff9cc689560e-00-22gyc9exall1t.kirk.replit.dev:3000/inscripciones',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      const result = await res.json();
      if (result.success) {
        Alert.alert('Inscripción enviada', 'Gracias por postularte.');
        setNombre('');
        setTipoDocumento('');
        setDocumento('');
        setCorreo('');
        setTelefono('');
        setPrograma('');
        setFechaNacimiento('');
        setNacionalidad('');
        setCiudad('');
        setDepartamento('');
        setMostrarFormulario(false);
      } else {
        Alert.alert('Error', result.message || 'No se pudo enviar la inscripción.');
      }
    } catch (error) {
      console.error('Error al enviar inscripción:', error);
      Alert.alert('Error', 'No se pudo conectar con el servidor.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.card}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.descripcion}>{descripcion}</Text>

      {!mostrarFormulario ? (
        <TouchableOpacity style={styles.boton} onPress={() => setMostrarFormulario(true)}>
          <Text style={styles.botonTexto}>Inscripciones abiertas</Text>
        </TouchableOpacity>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Nombre completo"
            value={nombre}
            onChangeText={setNombre}
          />

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={tipoDocumento}
              onValueChange={(itemValue) => setTipoDocumento(itemValue)}
            >
              <Picker.Item label="Tipo de documento" value="" />
              <Picker.Item label="Cédula de ciudadanía" value="CC" />
              <Picker.Item label="Tarjeta de identidad" value="TI" />
              <Picker.Item label="Cédula de extranjería" value="CE" />
              <Picker.Item label="Pasaporte" value="PA" />
            </Picker>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Número de documento"
            value={documento}
            onChangeText={setDocumento}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            value={correo}
            onChangeText={setCorreo}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Teléfono"
            value={telefono}
            onChangeText={setTelefono}
            keyboardType="phone-pad"
          />

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={programa}
              onValueChange={(itemValue) => setPrograma(itemValue)}
            >
              <Picker.Item label="Programa al que se quiere inscribir" value="" />
              <Picker.Item label="Vivienda" value="vivienda" />
              <Picker.Item label="Alimentación" value="alimentacion" />
              <Picker.Item label="Salud" value="salud" />
              <Picker.Item label="Educación" value="educacion" />
              <Picker.Item label="Bonos alimentarios" value="bonos" />
            </Picker>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Fecha de nacimiento (AAAA-MM-DD)"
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
            placeholder="Ciudad"
            value={ciudad}
            onChangeText={setCiudad}
          />
          <TextInput
            style={styles.input}
            placeholder="Departamento"
            value={departamento}
            onChangeText={setDepartamento}
          />

          <TouchableOpacity style={styles.boton} onPress={handleSubmit}>
            <Text style={styles.botonTexto}>Enviar inscripción</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F9F9F9',
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
    marginHorizontal: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  descripcion: {
    fontSize: 14,
    color: '#555',
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
    overflow: 'hidden',
  },
  boton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  botonTexto: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default Inscripciones;