
import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity,
  ScrollView, StyleSheet
} from 'react-native';

export default function DetailScreen({ product, onBack, onAddCart }) {
  const [size, setSize] = useState(40);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>← QUAY LẠI</Text>
        </TouchableOpacity>

        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price}</Text>

        <Text style={styles.heading}>MÔ TẢ SẢN PHẨM</Text>
        <Text style={styles.description}>{product.description}</Text>

        <Text style={styles.heading}>CHỌN SIZE GIÀY</Text>

        <View style={styles.sizes}>
          {[38, 39, 40, 41, 42, 43].map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.size, size === s && styles.active]}
              onPress={() => setSize(s)}
            >
              <Text style={[
                styles.sizeText,
                size === s && styles.activeText
              ]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.buy}
          onPress={() => onAddCart(product, size)}
        >
          <Text style={styles.buyText}>THÊM VÀO GIỎ HÀNG 🛒</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 280 },
  content: { padding: 18 },
  back: { color: '#FF6B35', fontWeight: 'bold', marginBottom: 20 },
  category: { color: '#888', marginTop: 5 },
  name: { fontSize: 25, fontWeight: 'bold', marginTop: 8 },
  price: {
    color: '#FF6B35',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12
  },
  heading: { fontWeight: 'bold', marginTop: 25, marginBottom: 12 },
  description: { color: '#666', lineHeight: 23 },
  sizes: { flexDirection: 'row', justifyContent: 'space-between' },
  size: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#DDD',
    padding: 12,
    borderRadius: 8
  },
  active: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  sizeText: { fontWeight: 'bold' },
  activeText: { color: 'white' },
  buy: {
    backgroundColor: '#FF6B35',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20
  },
  buyText: { color: 'white', fontWeight: 'bold' }
});
