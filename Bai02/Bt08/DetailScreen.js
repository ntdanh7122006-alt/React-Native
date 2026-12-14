
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable
} from 'react-native';
import styles from '../styles';

export default function DetailScreen({
  route,
  navigation,
  favorites = [],
  toggleFavorite
}) {
  const item = route?.params?.destination;

  if (!item) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy thông tin địa điểm.</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text>Quay lại</Text>
        </Pressable>
      </View>
    );
  }

  const isFavorite = favorites.includes(item.id);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={styles.detailImage}
      />

      <View style={styles.detailContent}>
        <Text style={styles.detailTitle}>{item.name}</Text>

        <Text style={styles.cardLocation}>
          📍 {item.location}
        </Text>

        <Text style={styles.cardPrice}>
          Giá tham khảo: {item.price}
        </Text>

        <Text style={styles.detailDescription}>
          {item.description}
        </Text>

        <Pressable
          style={styles.primaryButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Text style={styles.primaryButtonText}>
            {isFavorite
              ? '♥ Đã yêu thích - Bỏ yêu thích'
              : '♡ Thêm vào yêu thích'}
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.primaryButton,
            { backgroundColor: '#475467' }
          ]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.primaryButtonText}>
            Quay lại
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
