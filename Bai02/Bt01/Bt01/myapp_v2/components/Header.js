
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={s.header}>
      <Text style={s.logo}>🧋 THE GOD</Text>
      <Text style={s.sub}>TRÀ SỮA NGON - HƯƠNG VỊ TUYỆT VỜI</Text>

      <View style={s.banner}>
        <Text style={s.title}>CHÀO MỪNG ĐẾN VỚI THE GOD</Text>
        <Text style={s.desc}>
          Thưởng thức những ly trà sữa thơm ngon mỗi ngày!
        </Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: '#482817', padding: 22, paddingTop: 45 },
  logo: { color: '#FFF1D5', fontSize: 32, fontWeight: 'bold', textAlign: 'center' },
  sub: { color: '#F5C78D', textAlign: 'center', marginTop: 8 },
  banner: { backgroundColor: '#FFD49F', padding: 18, borderRadius: 20, marginTop: 25 },
  title: { color: '#542B17', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  desc: { color: '#542B17', textAlign: 'center', marginTop: 8 }
});
