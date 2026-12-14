
import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles';

export default function DestinationCard({
  item,
  isFavorite,
  onFavorite,
  onPress
}) {
  return (
    <View style={styles.card}>
      <Pressable onPress={onPress}>
        <Image
          source={{ uri: item.image }}
          style={styles.cardImage}
        />

        <View style={styles.cardContent}>
          <Text style={styles.cardName}>
            {item.name}
          </Text>

          <Text style={styles.cardLocation}>
            📍 {item.location}
          </Text>

          <Text style={styles.cardPrice}>
            Giá tham khảo: {item.price}
          </Text>
        </View>
      </Pressable>

      <Pressable
        style={{
          position: 'absolute',
          right: 15,
          top: 145,
          backgroundColor: '#FFFFFF',
          borderRadius: 30,
          padding: 9
        }}
        onPress={onFavorite}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={26}
          color={isFavorite ? '#E63946' : '#667085'}
        />
      </Pressable>
    </View>
  );
}
