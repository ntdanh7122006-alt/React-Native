
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  SafeAreaView
} from 'react-native';

import styles from '../styles';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Image
          source={{ uri: service.image }}
          style={styles.detailImage}
          resizeMode="cover"
        />

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            {service.name}
          </Text>

          <Text style={styles.price}>
            {service.price}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoBox}>
              ⏱ {service.duration}
            </Text>

            <Text style={styles.infoBox}>
              ✦ Chất lượng cao
            </Text>
          </View>

          <Text style={styles.subTitle}>
            Mô tả dịch vụ
          </Text>

          <Text style={styles.description}>
            {service.description}
          </Text>

          <Pressable
            style={styles.mainButton}
            onPress={() =>
              navigation.navigate('Booking', { service })
            }
          >
            <Text style={styles.buttonText}>
              ĐẶT LỊCH NGAY
            </Text>
          </Pressable>

          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>
              ← Quay lại danh sách
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
