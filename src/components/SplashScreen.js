import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, Image, StyleSheet, TouchableOpacity } from "react-native";
import { API } from "../config.js";
import { fetchJSON } from "../lib/net.js";
export default function SplashScreen({ onClose, onDiag }){
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(()=>{ let mounted = true; (async()=>{
    try{ await fetchJSON(API.SPLASH); }catch(e){ setError(`Splash no disponible: ${e?.message||'sin detalle'}`); }
    finally{ if(mounted) setLoading(false); }
  })(); return ()=>{mounted=false}; },[]);
  return (<View style={st.c}>
    <Image source={require("../../assets/sanmateo-icon.png")} style={st.img} resizeMode="contain" />
    <Text style={st.t}>Iniciando aplicación</Text>
    {loading && <ActivityIndicator size="small" />}
    {error? <Text style={st.e}>{error}</Text>:null}
    <View style={{flexDirection:'row', gap:12, marginTop:12}}>
      <TouchableOpacity style={st.b} onPress={onClose}><Text style={st.bt}>Entrar</Text></TouchableOpacity>
      <TouchableOpacity style={[st.b,{backgroundColor:'#6b7280'}]} onPress={onDiag}><Text style={st.bt}>Diagnóstico</Text></TouchableOpacity>
    </View>
  </View>);
}
const st=StyleSheet.create({c:{flex:1,alignItems:'center',justifyContent:'center',padding:24,backgroundColor:'#fff'},img:{width:160,height:160,marginBottom:12},t:{fontSize:22,fontWeight:'600',marginBottom:8},e:{color:'#B00020',marginTop:8,textAlign:'center'},b:{backgroundColor:'#0057FF',paddingVertical:12,paddingHorizontal:16,borderRadius:12},bt:{color:'#fff',fontWeight:'600'}});
