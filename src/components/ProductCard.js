import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
export default function ProductCard({ item, onPress }){
  return (
    <TouchableOpacity style={s.card} onPress={()=>onPress?.(item)}>
      {item?.image ? <Image source={{uri: item.image}} style={s.img}/> : <View style={[s.img,{backgroundColor:'#e5e7eb'}]} />}
      <Text numberOfLines={1} style={s.name}>{item?.name||'Producto'}</Text>
      <Text style={s.price}>${(item?.price||0).toLocaleString()}</Text>
    </TouchableOpacity>
  );
}
const s=StyleSheet.create({
  card:{flex:1, backgroundColor:'#fff', borderRadius:12, padding:8, margin:6, alignItems:'center', elevation:2, shadowColor:'#0002', shadowOpacity:0.1, shadowRadius:4},
  img:{width:'100%', aspectRatio:1, borderRadius:8},
  name:{marginTop:6, fontSize:12, fontWeight:'600', alignSelf:'flex-start'},
  price:{marginTop:2, fontSize:12, color:'#0a7'}
});
