import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabBar({ active='home', onHome, onCatalog, onLogout, cartCount=0 }){
  const Item = ({ label, icon, active, onPress, badge }) => (
    <TouchableOpacity onPress={onPress} style={s.item} accessibilityRole="button">
      <View style={[s.iconWrap, active && s.iconWrapA]}>
        {icon}
        {!!badge && <View style={s.badge}><Text style={s.badgeTxt}>{badge>99?'99+':badge}</Text></View>}
      </View>
      <Text style={[s.lbl, active && s.lblA]}>{label}</Text>
    </TouchableOpacity>
  );
  return (
    <View style={s.bar}>
      <Item
        label="Inicio"
        active={active==='home'}
        onPress={onHome}
        icon={<Ionicons name={active==='home'?'home':'home-outline'} size={22} />}
      />
      <Item
        label="Programas"
        active={active==='catalog'}
        onPress={onCatalog}
        icon={<MaterialCommunityIcons name={active==='catalog'?'view-grid':'view-grid-outline'} size={22} />}
        badge={cartCount||0}
      />
      <Item
        label="Salir"
        active={false}
        onPress={onLogout}
        icon={<Ionicons name="log-out-outline" size={22} />}
      />
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: Platform.select({ ios: 16, android: 12 }),
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#0A3D62',
    marginBottom: Platform.select({ ios: 10, android: 5 }), // ✅ Eleva la barra para que no se tape
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  iconWrap: {
    width: 40,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    position: 'relative',
  },
  iconWrapA: {
    backgroundColor: '#fff',
  },
  lbl: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '600',
  },
  lblA: {
    color: '#6b7280',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#ef4444',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTxt: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
