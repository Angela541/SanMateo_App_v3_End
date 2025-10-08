import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity, ScrollView, Keyboard } from 'react-native';
import { API } from '../config.js'; import { fetchJSON } from '../lib/net.js';
import ProductCard from '../components/ProductCard.js';
import TabBar from '../components/TabBar.js';

function normalize(str=''){ return str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }

const BANDS = [
  { key:'all', label:'Todos', fn: (p)=>true },
  { key:'low', label:'≤ $300k', fn: (p)=> (p?.price||0) <= 300000 },
  { key:'mid', label:'$300k–$800k', fn: (p)=> (p?.price||0) > 300000 && (p?.price||0) <= 800000 },
  { key:'high', label:'≥ $800k', fn: (p)=> (p?.price||0) > 800000 },
];

export default function CatalogScreen({ onHome, onLogout, onOpenProduct, cartCount=0 }){
  const [all,setAll]=useState([]);
  const [view,setView]=useState([]);
  const [query,setQuery]=useState('');
  const [band,setBand]=useState('all');
  const [loading,setLoading]=useState(true);
  const [err,setErr]=useState('');

  async function load(){ 
    setLoading(true); setErr(''); 
    try{ 
      const r=await fetchJSON(API.CATALOGO); 
      const arr=Array.isArray(r.json)?r.json:[]; 
      setAll(arr); 
      setView(arr);
    }
    catch(e){ setErr('No se pudo cargar catálogo'); }
    finally{ setLoading(false); }
  }

  useEffect(()=>{ load(); },[]);

  async function doSearch(){ 
    Keyboard.dismiss();
    const q = query.trim();
    if(!q) { applyFilters(all, band, ''); return; }
    try{ 
      const r = await fetchJSON(API.BUSCAR(q));
      let arr = Array.isArray(r.json) ? r.json : [];
      if(!arr.length){ 
        arr = all.filter(p => normalize(p?.name||'').includes(normalize(q)) || normalize(p?.description||'').includes(normalize(q)));
      }
      applyFilters(arr, band, q);
    }catch(e){ 
      applyFilters(all, band, q);
    }
  }

  function applyFilters(source, bandKey, q){
    const sel = BANDS.find(b=>b.key===bandKey) || BANDS[0];
    const base = source.filter(sel.fn);
    const text = normalize(q||'');
    const filtered = text ? base.filter(p => normalize(p?.name||'').includes(text) || normalize(p?.description||'').includes(text)) : base;
    setView(filtered);
  }

  function setBandAndFilter(k){ setBand(k); applyFilters(all, k, query); }

  return (<View style={{flex:1, backgroundColor:'#fff'}}>
    <Text style={s.t}>Catálogo</Text>

    <View style={s.searchRow}>
      <TextInput
        value={query} onChangeText={setQuery} onSubmitEditing={doSearch}
        placeholder="Buscar en catálogo" style={s.in} returnKeyType="search" blurOnSubmit={true}
      />
      <TouchableOpacity onPress={doSearch} style={s.btn}><Text style={s.btnT}>Buscar</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>{setQuery(''); setBand('all'); setView(all);}} style={[s.btn, s.btnGhost]}><Text style={[s.btnT, s.btnTG]}>Limpiar</Text></TouchableOpacity>
    </View>

    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={s.filters}
      contentContainerStyle={s.filtersContent}
      keyboardShouldPersistTaps="handled"
    >
      {BANDS.map((b, idx) => (
        <TouchableOpacity key={b.key} onPress={()=>setBandAndFilter(b.key)} style={[s.chip, band===b.key && s.chipA, idx===BANDS.length-1 && {marginRight:12}]}>
          <Text style={[s.chipT, band===b.key && s.chipTA]}>{b.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {loading? <Text style={{padding:12}}>Cargando…</Text>:null}
    {err? <Text style={{padding:12, color:'#B00020'}}>{err}</Text>:null}
    <Text style={{paddingHorizontal:12, color:'#6b7280'}}>{view.length} resultados</Text>
    <FlatList
      data={view}
      keyExtractor={(item,idx)=>String(item?.id ?? idx)}
      numColumns={2}
      contentContainerStyle={{padding:12, paddingBottom:80}}
      renderItem={({item})=>(<ProductCard item={item} onPress={(it)=>onOpenProduct?.(it)} />)}
      keyboardShouldPersistTaps="handled"
    />
    <TabBar active="catalog" onHome={onHome} onCatalog={()=>{}} onLogout={onLogout} cartCount={cartCount} />
  </View>);
}
const s=StyleSheet.create({
  t:{fontSize:22, fontWeight:'700', padding:12},
  searchRow:{flexDirection:'row', gap:8, paddingHorizontal:12},
  in:{flex:1, borderWidth:1, borderColor:'#e5e7eb', borderRadius:10, paddingHorizontal:12, paddingVertical:10, backgroundColor:'#fff'},
  btn:{backgroundColor:'#0057FF', paddingHorizontal:12, paddingVertical:10, borderRadius:10},
  btnT:{color:'#fff', fontWeight:'700'},
  btnGhost:{backgroundColor:'#f3f4f6'},
  btnTG:{color:'#111'},

  filters:{ paddingVertical:8, maxHeight:52 },
  filtersContent:{ paddingHorizontal:12, alignItems:'center' },
  chip:{ height:36, paddingHorizontal:14, borderRadius:18, borderWidth:1, borderColor:'#e5e7eb', backgroundColor:'#fff', marginRight:8, justifyContent:'center' },
  chipA:{ backgroundColor:'#0057FF', borderColor:'#0057FF' },
  chipT:{ color:'#111', fontWeight:'600' },
  chipTA:{ color:'#fff' }
});
