import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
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

  const [errors, setErrors] = useState({});

  const onlyText = (text, field, fieldName) => {
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (text === '' || regex.test(text)) {
      field(text);
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    } else {
      setErrors(prev => ({ ...prev, [fieldName]: 'Solo se permiten letras' }));
    }
  };

  const onlyNumbers = (text, field, fieldName) => {
    const regex = /^[0-9]*$/;
    if (regex.test(text)) {
      field(text);
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    } else {
      setErrors(prev => ({ ...prev, [fieldName]: 'Solo se permiten números' }));
    }
  };

  const validateEmail = (text) => {
    setCorreo(text);
    const regex = /\S+@\S+\.\S+/;
    if (!regex.test(text)) {
      setErrors(prev => ({ ...prev, correo: 'Correo no válido' }));
    } else {
      setErrors(prev => ({ ...prev, correo: '' }));
    }
  };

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
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Formulario de Inscripción</Text>

        <TextInput style={styles.input} placeholder="Nombres completos" value={nombre}
          onChangeText={(t) => onlyText(t, setNombre, 'nombre')} />
        {errors.nombre && <Text style={styles.error}>{errors.nombre}</Text>}

        <TextInput style={styles.input} placeholder="Apellidos" value={apellido}
          onChangeText={(t) => onlyText(t, setApellido, 'apellido')} />
        {errors.apellido && <Text style={styles.error}>{errors.apellido}</Text>}

        <View style={styles.pickerContainer}>
          <Text style={styles.label}>Tipo de Documento</Text>
          <Picker selectedValue={tipoDocumento} onValueChange={setTipoDocumento} style={styles.picker}>
            <Picker.Item label="Seleccione..." value="" />
            <Picker.Item label="Cédula de Ciudadanía" value="CC" />
            <Picker.Item label="Tarjeta de Identidad" value="TI" />
            <Picker.Item label="Cédula de Extranjería" value="CE" />
            <Picker.Item label="Pasaporte" value="PA" />
          </Picker>
        </View>

        <TextInput style={styles.input} placeholder="Número de documento" keyboardType="numeric" value={numeroDocumento}
          onChangeText={(t) => onlyNumbers(t, setNumeroDocumento, 'numeroDocumento')} />
        {errors.numeroDocumento && <Text style={styles.error}>{errors.numeroDocumento}</Text>}

        <TextInput style={styles.input} placeholder="Fecha de nacimiento (DD/MM/AAAA)" value={fechaNacimiento}
          onChangeText={setFechaNacimiento} />

        <TextInput style={styles.input} placeholder="Nacionalidad" value={nacionalidad}
          onChangeText={(t) => onlyText(t, setNacionalidad, 'nacionalidad')} />
        {errors.nacionalidad && <Text style={styles.error}>{errors.nacionalidad}</Text>}

        <TextInput style={styles.input} placeholder="Departamento" value={departamento}
          onChangeText={(t) => onlyText(t, setDepartamento, 'departamento')} />
        {errors.departamento && <Text style={styles.error}>{errors.departamento}</Text>}

        <TextInput style={styles.input} placeholder="Ciudad" value={ciudad}
          onChangeText={(t) => onlyText(t, setCiudad, 'ciudad')} />
        {errors.ciudad && <Text style={styles.error}>{errors.ciudad}</Text>}

        <TextInput style={styles.input} placeholder="Barrio" value={barrio}
          onChangeText={(t) => onlyText(t, setBarrio, 'barrio')} />
        {errors.barrio && <Text style={styles.error}>{errors.barrio}</Text>}

        <TextInput style={styles.input} placeholder="Teléfono" keyboardType="phone-pad" value={telefono}
          onChangeText={(t) => onlyNumbers(t, setTelefono, 'telefono')} />
        {errors.telefono && <Text style={styles.error}>{errors.telefono}</Text>}

        <TextInput style={styles.input} placeholder="Correo electrónico" keyboardType="email-address" value={correo}
          onChangeText={validateEmail} />
        {errors.correo && <Text style={styles.error}>{errors.correo}</Text>}

        <View style={styles.pickerContainer}>
          <Text style={styles.label}>Programa al que desea inscribirse</Text>
          <Picker selectedValue={programa} onValueChange={setPrograma} style={styles.picker}>
            <Picker.Item label="Seleccione un programa..." value="" />
            <Picker.Item label="Apoyo Alimentario" value="alimentario" />
            <Picker.Item label="Vivienda Social" value="vivienda" />
            <Picker.Item label="Subsidio Estudiantil" value="estudiantil" />
            <Picker.Item label="Auxilio Económico" value="economico" />
            <Picker.Item label="Programa Adulto Mayor" value="adulto_mayor" />
            <Picker.Item label="Becas Educativas" value="becas" />
            <Picker.Item label="Atención a Discapacidad" value="discapacidad" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Enviar</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100,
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
    marginBottom: 5,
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
  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 5,
    marginLeft: 5,
  }
});
