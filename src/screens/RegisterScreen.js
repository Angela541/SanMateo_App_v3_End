import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Keyboard } from 'react-native';
import { API } from '../config.js';
import { fetchJSON } from '../lib/net.js';
export default function RegisterScreen({ onBack }){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [busy,setBusy]=useState(false);
  async function doRegister(){
    if(!name||!email||!password){ Alert.alert('Campos requeridos','Completa todos los campos.'); return; }
    setBusy=true; Keyboard.dismiss();
    try{
      const { response, json, text } = await fetchJSON(API.REGISTER, {
        method:'POST',
        headers:{ 'Content-Type':'application/json; charset=utf-8' },
        body: JSON.stringify({ name, email, password })
      });
      if(response.ok && json?.success){
        Alert.alert('Listo','Usuario creado. Ahora inicia sesión.', [{text:'OK', onPress:onBack}]);
      }else{
        Alert.alert('Error', json?.message || text.slice(0,120));
      }
    }catch(e){ Alert.alert('Error', e?.message||'No se pudo registrar.'); }
    finally{ setBusy=false; }
  }
  return (<View style={s.c}>
    <Text style={s.t}>Crear cuenta</Text>
    <TextInput style={s.in} placeholder="Nombre completo" value={name} onChangeText={setName} />
    <TextInput style={s.in} placeholder="Correo" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
    <TextInput style={s.in} placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} />
    <TouchableOpacity style={[s.b, busy&&{opacity:0.7}]} disabled={busy} onPress={doRegister}><Text style={s.bt}>{busy?'Enviando…':'Registrarme'}</Text></TouchableOpacity>
    <TouchableOpacity onPress={onBack} style={{marginTop:12, alignSelf:'center'}}><Text>Volver al login</Text></TouchableOpacity>
  </View>);
}
const s=StyleSheet.create({c:{flex:1,justifyContent:'center',padding:24,backgroundColor:'#fff'},t:{fontSize:22,fontWeight:'700',textAlign:'center',marginBottom:16},in:{borderWidth:1,borderColor:'#ddd',borderRadius:10,padding:12,marginBottom:12},b:{backgroundColor:'#0057FF',padding:14,borderRadius:12,alignItems:'center'},bt:{color:'#fff',fontWeight:'700'}});
