  import React, { useEffect, useState } from 'react';
  import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
  import { API } from '../config.js';
  import { fetchJSON } from '../lib/net.js';
  import TabBar from '../components/TabBar.js';

  const { width } = Dimensions.get('window');

  export default function ProductDetailScreen({ product, onBack, user, onHome, onCatalog, onLogout, onCartInc }) {
    const [data, setData] = useState(product || null);
    const [busy, setBusy] = useState(false);
    const id = product?.id;

    useEffect(() => {
      (async () => {
        if (!id) return;
        try {
          const r = await fetchJSON(API.PRODUCTO(id));
          if (r.response.ok && r.json) setData(r.json);
        } catch (e) {}
      })();
    }, [id]);

    async function addToCart() {
      if (!user?.email) {
        alert("No hay usuario. Inicia sesión.");
        return;
      }
      if (!id) return;

      setBusy(true);
      try {
        const { response, json, text } = await fetchJSON(API.CARRITO_POST, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ email: user.email, productId: id, quantity: 1 }),
        });
        if (response.ok && json?.success) {
          onCartInc?.(1);
          alert("Agregado al carrito");
        } else {
          alert(json?.message || text.slice(0, 120));
        }
      } catch (e) {
        alert(e?.message || "No se pudo agregar");
      } finally {
        setBusy(false);
      }
    }

    if (!data) {
      return (
        <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
          <Text>Cargando…</Text>
        </View>
      );
    }

    // === PROGRAMAS SEGÚN CATEGORÍA ===

    const proyectosVivienda = [
      {
        url: "https://images.unsplash.com/photo-1604035531107-d4026260db21?auto=format&fit=crop&q=80&w=1326",
        titulo: "Proyecto Casa Miya",
        descripcion: "Vivienda prioritaria para familias víctimas del conflicto con subsidios y acompañamiento social.",
      },
      {
        url: "https://images.unsplash.com/photo-1578854959361-613d935dc1c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332",
        titulo: "Hogares para la Paz",
        descripcion: "Reconstrucción de comunidades desplazadas mediante viviendas dignas y seguras.",
      },
      {
        url: "https://images.unsplash.com/photo-1628649511508-2f4a5ab7e0a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1139",
        titulo: "Vivienda Renacer",
        descripcion: "Restitución del derecho a la vivienda para mujeres y familias afectadas.",
      },
      {
        url: "https://images.unsplash.com/photo-1657302156653-a08a4681f449?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        titulo: "Techo Esperanza",
        descripcion: "Entrega de viviendas rurales para el retorno seguro de comunidades desplazadas.",
      },
    ];

    const beneficiosSalud = [
      {
        url: "https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2071",
        titulo: "Atención Integral a Víctimas",
        descripcion: "Cobertura médica gratuita y atención prioritaria para víctimas registradas.",
      },
      {
        url: "https://plus.unsplash.com/premium_photo-1702598774014-aa69ed27136b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        titulo: "Salud para Todos",
        descripcion: "Acceso preferencial al sistema de salud con programas preventivos.",
      },
      {
        url: "https://images.unsplash.com/photo-1582848892119-ab90f69b769e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        titulo: "Bienestar Mental",
        descripcion: "Apoyo psicológico especializado y acompañamiento emocional gratuito.",
      },
      {
        url: "https://images.unsplash.com/photo-1582848892119-ab90f69b769e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        titulo: "Rehabilitación y Cuidados",
        descripcion: "Servicios de fisioterapia, rehabilitación y medicinas esenciales sin costo.",
      },
    ];

    const becasEducacion = [
      {
        url: "https://images.unsplash.com/photo-1758270703648-1559ddc68a22?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331",
        titulo: "Becas Renacer",
        descripcion: "Subsidios de educación superior para jóvenes víctimas del conflicto.",
      },
      {
        url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1326",
        titulo: "Educación para la Paz",
        descripcion: "Apoyo educativo para ingresar a universidades públicas y técnicas.",
      },
      {
        url: "https://plus.unsplash.com/premium_photo-1723485665036-807c2071b035?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmVjYXMlMjBwYXJhJTIwbG9zJTIwam92ZW5lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
        titulo: "Formación Técnica",
        descripcion: "Capacitaciones y cursos técnicos orientados a la empleabilidad.",
      },
      {
        url: "https://images.unsplash.com/photo-1759755486391-d7bd120924f3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
        titulo: "Retorno Escolar",
        descripcion: "Apoyo para que niños y jóvenes desplazados retomen sus estudios con acompañamiento.",
      },
    ];

    const programasNutricion = [
      {
        url: "https://media.istockphoto.com/id/1498170916/es/foto/una-pareja-est%C3%A1-llevando-una-bolsa-de-comida-en-el-banco-de-alimentos-y-ropa.webp?a=1&b=1&s=612x612&w=0&k=20&c=heCHOgU_1xnlGeGgSBGRtbQMjcU1mD6IhX7IYgt2NgU=",
        titulo: "Apoyo Alimentario Humanitario",
        descripcion: "Entrega de paquetes alimentarios a familias víctimas en situación de vulnerabilidad.",
      },
      {
        url: "https://images.unsplash.com/photo-1676286853148-ec365527c872?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1168",
        titulo: "Nutrición Infantil",
        descripcion: "Programas de alimentación para niños víctimas mediante comedores comunitarios.",
      },
      {
        url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1326",
        titulo: "Huertas Familiares",
        descripcion: "Promoción de huertas y seguridad alimentaria a nivel local.",
      },
      {
        url: "https://images.unsplash.com/photo-1623137124446-0cc256f96d6b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=733",
        titulo: "Apoyo a Gestantes",
        descripcion: "Programas de suplementación y educación nutricional para gestantes y lactantes.",
      },
    ];

    // === FUNCIÓN PARA MOSTRAR LOS BLOQUES ===
    const renderBloque = (titulo, items) => (
      <>
        <Text style={s.subtitle}>{titulo}</Text>
        {items.map((item, index) => (
          <View key={index} style={s.projectCard}>
            <Image source={{ uri: item.url }} style={s.projectImg} />
            <View style={s.projectInfo}>
              <Text style={s.projectTitle}>{item.titulo}</Text>
              <Text style={s.projectDesc}>{item.descripcion}</Text>
            </View>
          </View>
        ))}
      </>
    );

    // === RENDER PRINCIPAL ===
    return (
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <ScrollView contentContainerStyle={s.c} keyboardShouldPersistTaps="handled">
          <Text style={s.name}>{data?.name || 'Programa'}</Text>
          {data?.image ? <Image source={{ uri: data.image }} style={s.img} /> : null}
          {data?.description ? <Text style={s.desc}>{data.description}</Text> : null}

          {data?.name?.includes('Vivienda') && renderBloque("🏠 Programas de Vivienda", proyectosVivienda)}
          {data?.name?.includes('Salud') && renderBloque("❤️ Beneficios de Salud", beneficiosSalud)}
          {(data?.name?.includes('Educ') || data?.name?.includes('Beca')) &&
            renderBloque("🎓 Becas y Educación", becasEducacion)}
          {data?.name?.includes('Nutrición') && renderBloque("🍎 Programas de Nutrición", programasNutricion)}

          <View style={s.row}>
            <TouchableOpacity style={[s.btn, { backgroundColor: '#6b7280' }]} onPress={onBack}>
              <Text style={s.bt}>Volver</Text>
            </TouchableOpacity>
            {/*
            <TouchableOpacity style={s.btn} onPress={addToCart} disabled={busy}>
              <Text style={s.bt}>{busy ? 'Agregando…' : 'Agregar al carrito'}</Text>
            </TouchableOpacity>
            */}
          </View>

          <View style={{ height: 20 }} />
        </ScrollView>

        <TabBar active="" onHome={onHome} onCatalog={onCatalog} onLogout={onLogout} />
      </View>
    );
  }

  const s = StyleSheet.create({
    c: { padding: 16, paddingBottom: 120 },
    name: { fontSize: 22, fontWeight: '800', marginBottom: 10, textAlign: 'center', color: '#1e3a8a' },
    img: { width: '100%', height: 240, borderRadius: 14, marginTop: 10, backgroundColor: '#eef2ff' },
    desc: { marginTop: 10, color: '#333', lineHeight: 20, textAlign: 'justify' },
    subtitle: { fontSize: 18, fontWeight: "600", marginTop: 20, marginBottom: 10, textAlign: 'center', color: '#1e40af' },
    row: { flexDirection: 'row', gap: 12, marginTop: 16 },
    btn: { flex: 1, backgroundColor: '#0057FF', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
    bt: { color: '#fff', fontWeight: '700' },

    projectCard: {
      backgroundColor: '#fff',
      borderRadius: 14,
      marginBottom: 16,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 3,
    },
    projectImg: { width: '100%', height: 200, resizeMode: 'cover' },
    projectInfo: { padding: 12 },
    projectTitle: { fontSize: 16, fontWeight: '700', marginBottom: 6, color: '#1e3a8a' },
    projectDesc: { fontSize: 14, color: '#444', lineHeight: 19 },
  });
