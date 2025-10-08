import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
export default function Hamburger({ onHome, onLogout }){
  const [open,setOpen]=useState(false);
  return (<>
    <TouchableOpacity onPress={()=>setOpen(true)} style={s.icon} accessibilityLabel="Abrir menú">
      <Text style={{fontSize:22}}>☰</Text>
    </TouchableOpacity>
    <Modal visible={open} transparent animationType="fade">
      <TouchableOpacity style={s.backdrop} onPress={()=>setOpen(false)} />
      <View style={s.sheet}>
        <Text style={s.title}>Menú</Text>
        <TouchableOpacity style={s.item} onPress={()=>{setOpen(false); onHome?.();}}><Text>Inicio</Text></TouchableOpacity>
        <TouchableOpacity style={s.item} onPress={()=>{setOpen(false); onLogout?.();}}><Text>Salir</Text></TouchableOpacity>
      </View>
    </Modal>
  </>);
}
const s=StyleSheet.create({
  icon:{padding:8},
  backdrop:{flex:1, backgroundColor:'#0006'},
  sheet:{position:'absolute', left:0, top:0, bottom:0, width:240, backgroundColor:'#fff', paddingTop:48, paddingHorizontal:12, elevation:6},
  title:{fontWeight:'700', fontSize:16, marginBottom:12},
  item:{paddingVertical:12}
});
