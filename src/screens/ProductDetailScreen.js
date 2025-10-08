import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { API } from '../config.js';
import { fetchJSON } from '../lib/net.js';
import TabBar from '../components/TabBar.js';

export default function ProductDetailScreen({ product, onBack, user, onHome, onCatalog, onLogout, onCartInc }){
  const [data,setData]=useState(product||null);
  const [busy,setBusy]=useState(false);
  const id = product?.id;

  useEffect(()=>{ (async()=>{
    if(!id) return;
    try{
      const r = await fetchJSON(API.PRODUCTO(id));
      if(r.response.ok && r.json) setData(r.json);
    }catch(e){}
  })(); },[id]);

  async function addToCart(){
    if(!user?.email){ alert("No hay usuario. Inicia sesión."); return; }
    if(!id){ return; }
    setBusy(true);
    try{
      const { response, json, text } = await fetchJSON(API.CARRITO_POST, {
        method:'POST',
        headers:{'Content-Type':'application/json; charset=utf-8'},
        body: JSON.stringify({ email: user.email, productId: id, quantity: 1 })
      });
      if(response.ok && json?.success){ 
        onCartInc?.(1);
        alert("Agregado al carrito"); 
      }
      else { alert(json?.message || text.slice(0,120)); }
    }catch(e){ alert(e?.message||"No se pudo agregar"); }
    finally{ setBusy(false); }
  }

  if(!data){ return (<View style={{flex:1, backgroundColor:'#fff', justifyContent:'center', alignItems:'center'}}><Text>Cargando…</Text></View>); }

  return (<View style={{flex:1, backgroundColor:'#fff'}}>
    <ScrollView contentContainerStyle={s.c} keyboardShouldPersistTaps="handled">
      <Image source={data?.image ? {uri:data.image}:{}} style={s.img} />
      <Text style={s.name}>{data?.name||'Producto'}</Text>
      <Text style={s.price}>${(data?.price||0).toLocaleString()}</Text>
      {data?.description ? <Text style={s.desc}>{data.description}</Text> : null}

      <View style={s.row}>
        <TouchableOpacity style={[s.btn, {backgroundColor:'#6b7280'}]} onPress={onBack}><Text style={s.bt}>Volver</Text></TouchableOpacity>
        <TouchableOpacity style={s.btn} onPress={addToCart} disabled={busy}><Text style={s.bt}>{busy?'Agregando…':'Agregar al carrito'}</Text></TouchableOpacity>
      </View>
      <View style={{height:12}} />
    </ScrollView>
    <TabBar active="" onHome={onHome} onCatalog={onCatalog} onLogout={onLogout} />
  </View>);
}

const s=StyleSheet.create({
  c:{padding:16, paddingBottom:100},
  img:{width:'100%', height:260, borderRadius:14, backgroundColor:'#eef2ff'},
  name:{fontSize:20, fontWeight:'700', marginTop:12},
  price:{color:'#0a7', fontSize:16, marginTop:4},
  desc:{marginTop:10, color:'#333', lineHeight:20},
  row:{flexDirection:'row', gap:12, marginTop:16},
  btn:{flex:1, backgroundColor:'#0057FF', paddingVertical:12, borderRadius:12, alignItems:'center'},
  bt:{color:'#fff', fontWeight:'700'}
});
