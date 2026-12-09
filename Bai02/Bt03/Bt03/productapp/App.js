
import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar
} from 'react-native';

// =====================================
// PHẦN 1: COMPONENT PRODUCTCARD
// =====================================

function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.price}>
          {product.price}
        </Text>
      </View>
    </View>
  );
}

// =====================================
// PHẦN 2: DỮ LIỆU SẢN PHẨM
// =====================================

const PRODUCTS = [
  {
    id: '1',
    name: 'Trà sữa trân châu',
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=500',
    price: '35.000đ',
    description: 'Trà sữa thơm ngon, trân châu dai giòn.'
  },
  {
    id: '2',
    name: 'Cà phê sữa đá',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500',
    price: '25.000đ',
    description: 'Cà phê đậm đà kết hợp cùng sữa đặc.'
  },
  {
    id: '3',
    name: 'Trà đào cam sả',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
    price: '30.000đ',
    description: 'Trà đào thanh mát, vị cam và sả thơm.'
  },
  {
    id: '4',
    name: 'Matcha Latte',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500',
    price: '40.000đ',
    description: 'Matcha Nhật Bản béo nhẹ, thơm dịu.'
  },
  {
    id: '5',
    name: 'Nước ép cam',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
    price: '28.000đ',
    description: 'Nước cam tươi nguyên chất giàu vitamin.'
  },
  {
    id: '6',
    name: 'Sinh tố dâu',
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500',
    price: '38.000đ',
    description: 'Sinh tố dâu tây thơm ngon, mát lạnh.'
  }
];

// =====================================
// PHẦN 3: APP VÀ FLATLIST
// =====================================

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.shopName}>
          MILK TEA HOUSE
        </Text>

        <Text style={styles.subtitle}>
          Thức uống ngon mỗi ngày
        </Text>
      </View>

      <Text style={styles.title}>
        DANH SÁCH SẢN PHẨM
      </Text>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

// =====================================
// PHẦN 4: STYLE GIAO DIỆN
// =====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: '#6F4E37',
    padding: 22,
    alignItems: 'center',
  },

  shopName: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    margin: 18,
  },

  list: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    padding: 12,
    elevation: 3,
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 10,
  },

  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },

  description: {
    fontSize: 13,
    color: '#777777',
    marginTop: 7,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D35400',
    marginTop: 8,
  },
});
