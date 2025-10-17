import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity style={s.card} onPress={() => onPress?.(item)}>
      {item?.image ? (
        <Image source={{ uri: item.image }} style={s.img} />
      ) : (
        <View style={[s.img, { backgroundColor: '#e5e7eb' }]} />
      )}
      <Text numberOfLines={1} style={s.name}>
        {item?.name || 'Producto'}
      </Text>
      <Text numberOfLines={2} style={s.desc}>
        {item?.descripcion || 'Descripción no disponible'}
      </Text>
      <Text style={s.cupos}>
        {item?.precio || 'Sin cupos'}
      </Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: {
    width: '48%', // ✅ ancho fijo para dos por fila
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    padding: 8,
    marginBottom: 16, // ✅ solo margen inferior para separación vertical
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#0002',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  img: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  name: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '700',
    color: '#065F46',
    alignSelf: 'flex-start',
  },
  desc: {
    marginTop: 4,
    fontSize: 12,
    color: '#374151',
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  cupos: {
    marginTop: 4,
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    alignSelf: 'flex-start',
  },
});