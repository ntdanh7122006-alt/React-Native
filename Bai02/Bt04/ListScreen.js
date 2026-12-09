
import React from 'react';
import {
  View, Text, Image, TouchableOpacity,
  ScrollView, StyleSheet
} from 'react-native';

import products from './products';

export default function ListScreen({ onSelect }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>TẤT CẢ SẢN PHẨM</Text>
        <Text style={styles.sub}>Bộ sưu tập giày dành cho bạn</Text>
      </View>

      <View style={styles.grid}>
        {products.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => onSelect(item)}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.price}>{item.price}</Text>
            <Text style={styles.detail}>XEM CHI TIẾT →</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { padding: 16 },
  title: { fontSize: 21, fontWeight: 'bold' },
  sub: { color: '#888', marginTop: 5 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 12
  },
  card: {
    width: '48%',
    backgroundColor: 'white',
    padding: 9,
    borderRadius: 12,
    marginBottom: 14
  },
  image: { width: '100%', height: 135, borderRadius: 9 },
  name: { fontWeight: 'bold', marginTop: 9, fontSize: 14 },
  category: { color: '#888', fontSize: 12, marginTop: 5 },
  price: { color: '#FF6B35', fontWeight: 'bold', marginTop: 8 },
  detail: { fontSize: 11, marginTop: 9, color: '#555' }
});
