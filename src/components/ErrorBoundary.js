import React from 'react'; import { View, Text, StyleSheet, ScrollView } from 'react-native';
export default class ErrorBoundary extends React.Component{
  constructor(p){ super(p); this.state={hasError:false, info:''}; }
  static getDerivedStateFromError(){ return {hasError:true}; }
  componentDidCatch(e){ this.setState({info: (e?.stack||e?.message||'')+''}); }
  render(){ if(this.state.hasError){ return (<ScrollView contentContainerStyle={s.c}><Text style={s.t}>Algo salió mal</Text><Text style={s.s}>{this.state.info}</Text></ScrollView>);} return this.props.children; }
}
const s=StyleSheet.create({c:{flexGrow:1,alignItems:'center',justifyContent:'center',padding:24},t:{fontSize:18,fontWeight:'600',marginBottom:8},s:{color:'#B00020'}});
