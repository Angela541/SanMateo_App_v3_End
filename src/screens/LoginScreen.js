import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Keyboard } from "react-native";
import { API } from "../config.js";
import { fetchJSON } from "../lib/net.js";
export default function LoginScreen({ onSuccess, onRegister }){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false);
  async function doLogin(){
    if(!email||!password){ alert("Ingresa correo y contraseña."); return; }
    setBusy(true); Keyboard.dismiss();
    try{
      const { response, json } = await fetchJSON(API.LOGIN, { method:"POST", headers:{"Content-Type":"application/json; charset=utf-8"}, body: JSON.stringify({ email, password })});
      if(response.ok && json?.success){ onSuccess?.(json); }
      else { alert(json?.message || "Credenciales inválidas"); }
    }catch(e){ alert(e?.message||"No se pudo conectar."); }
    finally{ setBusy(false); }
  }
  return (<View style={s.c}>
    <Image source={require("../../assets/sanmateo-icon.png")} style={{width:120, height:120, alignSelf:'center', marginBottom:12}} />
    <Text style={s.t}>Iniciar sesión</Text>
    <TextInput placeholder="Correo" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} style={s.in} returnKeyType="next" />
    <TextInput placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} style={s.in} returnKeyType="done" onSubmitEditing={doLogin} blurOnSubmit={true} />
    <TouchableOpacity onPress={doLogin} style={[s.b, busy && {opacity:0.7}]} disabled={busy}><Text style={s.bt}>{busy?"Validando…":"Ingresar"}</Text></TouchableOpacity>
    <TouchableOpacity onPress={onRegister} style={{marginTop:12, alignSelf:'center'}}><Text>Crear cuenta nueva</Text></TouchableOpacity>
  </View>);
}
const s=StyleSheet.create({c:{flex:1,justifyContent:"center",padding:24,backgroundColor:"#fff"},t:{fontSize:22,fontWeight:"600",marginBottom:16,textAlign:"center"},in:{borderWidth:1,borderColor:"#ddd",borderRadius:10,padding:12,marginBottom:12},b:{backgroundColor:"#0057FF",padding:14,borderRadius:12,alignItems:"center"},bt:{color:"#fff",fontWeight:"600"}});
