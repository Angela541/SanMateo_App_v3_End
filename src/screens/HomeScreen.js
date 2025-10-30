import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, ScrollView,
  Image, TouchableOpacity, FlatList, Keyboard, Linking
} from 'react-native';
import { API } from '../config.js';
import { fetchJSON } from '../lib/net.js';
import ProductCard from '../components/ProductCard.js';
import TabBar from '../components/TabBar.js';
import Hamburger from '../components/Hamburger.js';
import Inscripciones from '../components/Inscripciones.js';

function normalize(str = '') {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export default function HomeScreen({
  user,
  onCatalog,
  onLogout,
  onHome,
  onOpenProduct,
  onOpenNews,  
  cartCount = 0,
  onOpenFormulario, // ✅ Prop para abrir el formulario
}) {
  const [query, setQuery] = useState('');
  const [banners, setBanners] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const inputRef = useRef(null);

  function normalize(str=''){ return str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }

 
  
  

  async function loadInitial() {
    setLoading(true);
    setErr('');
    try {
      const resB = await fetchJSON(API.BANNERS);
      if (resB.response.ok && Array.isArray(resB.json)) setBanners(resB.json);
      const resC = await fetchJSON(API.CATALOGO);
      const arr = Array.isArray(resC.json) ? resC.json : [];
      setProducts(arr.slice(0, 4)); // solo 4 productos
    } catch (e) {
      setErr(e?.message || 'Error cargando datos');
    } finally {
      setLoading(false);
    }
  }

  async function doSearch() {
    Keyboard.dismiss();
    if (!query.trim()) { loadInitial(); return; }
    try {
      const r = await fetchJSON(API.BUSCAR(query.trim()));
      let arr = Array.isArray(r.json) ? r.json : [];
      if (!arr.length) {
        const all = await fetchJSON(API.CATALOGO);
        const list = Array.isArray(all.json) ? all.json : [];
        const q = normalize(query.trim());
        arr = list.filter(p =>
          normalize(p?.name || '').includes(q) ||
          normalize(p?.description || '').includes(q)
        );
      }
      setProducts(arr.slice(0, 4));
    } catch (e) {
      setErr('No se pudo buscar');
    }
  }

  useEffect(() => { loadInitial(); }, []);

  const Banner = ({ item }) => (
    <TouchableOpacity
      style={s.bannerItem}
      onPress={() => onOpenNews?.(item?.link)}
      /* onPress={() => item?.link && Linking.openURL(item.link)} */
    >
      {item?.image ? (
        <Image source={{uri:item.image}} style={s.bannerImg}/>
      ) : (
        <View style={[s.bannerImg,{backgroundColor:'#dbeafe'}]} />
      )}
      <Text style={s.bannerTitle} numberOfLines={2}>{item?.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={s.c}>
      {/* 🔹 Barra superior */}
      <View style={s.header}>
        <Hamburger onHome={onHome} onLogout={onLogout} onInscripciones={onOpenFormulario} />
        <TextInput
          ref={inputRef}
          style={s.search}
          placeholder="Buscar"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={doSearch}
          returnKeyType="search"
          blurOnSubmit={true}
        />
        <TouchableOpacity style={s.searchBtn} onPress={doSearch}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Ir</Text>
        </TouchableOpacity>
      </View>

      {/* 🔹 Contenido principal */}
      <ScrollView contentContainerStyle={{ padding: 12 }} keyboardShouldPersistTaps="handled">
        <Text style={s.section}>Noticias</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingVertical: 8 }}>
          {banners.map((b, i) => (<Banner key={i} item={b} />))}
        </ScrollView>

        <Text style={s.section}>Portal de Programas</Text>
        <FlatList
          data={products}
          keyExtractor={(item, idx) => String(item?.id ?? idx)}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={(it) => onOpenProduct?.(it)} />
          )}
          scrollEnabled={false}
        />

        {err ? <Text style={{ color: '#B00020', marginTop: 8 }}>{err}</Text> : null}
        {loading ? <Text style={{ marginTop: 8 }}>Cargando…</Text> : null}
      </ScrollView>

      {/* 🔹 Botón de inscripciones */}
      <Inscripciones
        titulo="Convocatoria de Inscripciones 2025"
        descripcion="Postúlate a oportunidades de programas para comunidades vulnerables."
        onPress={onOpenFormulario} // ✅ Llama a la función que abre el formulario
      />

      {/* 🔹 Barra inferior */}
      <TabBar
        active="home"
        onHome={onHome}
        onCatalog={onCatalog}
        onLogout={onLogout}
        cartCount={cartCount}
      />
    </View>
  );
}

const s = StyleSheet.create({
  c: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    gap: 8
  },
  search: {
    flex: 1,
    backgroundColor: '#eef2ff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  searchBtn: {
    backgroundColor: '#0057FF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10
  },
  section: {
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 8,
    fontSize: 20
  },
  bannerItem: {
    width: 280,
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    alignItems: 'center'
  },
  bannerImg: {
    width: '100%',
    height: '100%'
  },
  bannerTitle: {
    position: 'absolute',
    bottom: 8,
    left: 12,
    right: 12,
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: 'hidden'
  }
});
