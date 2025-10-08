import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { API } from "../config.js";
import { fetchText } from "../lib/net.js";
export default function DiagScreen(){
  const [logs, setLogs] = useState([]);
  const push = (line) => setLogs((prev) => [line, ...prev].slice(0, 120));
  async function check(name, url, init){
    try{
      const r = await fetchText(url, init);
      push(`${name} → ${r.r.status} ${r.r.ok ? 'OK' : 'FAIL'} · ${r.text.slice(0,160)}`);
    }catch(e){ push(`${name} → ERROR · ${e?.message}`); }
  }
  return (
    <View style={s.c}>
      <Text style={s.t}>Diagnóstico</Text>
      <TouchableOpacity style={s.b} onPress={()=>check('healthz', API.HEALTH)}><Text style={s.bt}>/healthz</Text></TouchableOpacity>
      <TouchableOpacity style={s.b} onPress={()=>check('splash', API.SPLASH)}><Text style={s.bt}>/api/splash</Text></TouchableOpacity>
      <TouchableOpacity style={s.b} onPress={()=>check('banners', API.BANNERS)}><Text style={s.bt}>/banners</Text></TouchableOpacity>
      <ScrollView style={s.log} keyboardShouldPersistTaps="handled"><Text>{logs.join("\n")}</Text></ScrollView>
    </View>
  );
}
const s=StyleSheet.create({
  c:{flex:1,padding:16,backgroundColor:'#fff'},
  t:{fontSize:18,fontWeight:'600',marginBottom:12},
  b:{backgroundColor:'#0057FF',padding:12,borderRadius:10,marginBottom:8,alignItems:'center'},
  bt:{color:'#fff',fontWeight:'600'},
  log:{flex:1,marginTop:12,backgroundColor:'#f6f6f6',borderRadius:10,padding:10}
});
