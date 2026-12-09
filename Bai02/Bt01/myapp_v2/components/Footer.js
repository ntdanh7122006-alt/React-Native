
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={s.footer}>
      <Text style={s.title}>THÔNG TIN CỬA HÀNG</Text>
      <Text style={s.text}>📍 Địa chỉ: Diên Thọ, Khánh Hòa</Text>
      <Text style={s.text}>☎ Hotline: 0905004924</Text>
      <Text style={s.text}>🕒 Giờ mở cửa: 8:00 - 22:00</Text>
      <View style={s.line} />
      <Text style={s.thanks}>CẢM ƠN QUÝ KHÁCH ĐÃ GHÉ THĂM!</Text>
    </View>
  );
}

const s = StyleSheet.create({
  footer: { backgroundColor: '#482817', padding: 23, alignItems: 'center' },
  title: { color: '#FFD49F', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  text: { color: 'white', marginBottom: 10, fontSize: 14 },
  line: { height: 1, backgroundColor: '#D5A36E', width: '100%', marginVertical: 15 },
  thanks: { color: '#FFD49F', fontWeight: 'bold', textAlign: 'center' }
});
