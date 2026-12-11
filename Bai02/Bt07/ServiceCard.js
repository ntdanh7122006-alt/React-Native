
import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import styles from '../styles';

export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable style={styles.serviceCard} onPress={onPress}>
      <Image
        source={{ uri: service.image }}
        style={styles.serviceImage}
        resizeMode="cover"
      />

      <View style={styles.serviceInfo}>
        <Text style={styles.serviceName}>{service.name}</Text>
        <Text style={styles.muted}>⏱ {service.duration}</Text>
        <Text style={styles.price}>{service.price}</Text>
        <Text style={styles.detailLink}>Xem chi tiết →</Text>
      </View>
    </Pressable>
  );
}
