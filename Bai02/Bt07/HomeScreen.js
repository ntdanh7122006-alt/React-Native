
import React from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../data';
import styles from '../styles';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Text style={styles.logo}>
            BOOKING<Text style={styles.logoGold}> APP</Text>
          </Text>
          <Text style={{ fontSize: 25, color: '#BD9861' }}>✦</Text>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerSmall}>
            CHĂM SÓC BẢN THÂN
          </Text>

          <Text style={styles.bannerTitle}>
            Thư giãn & Tận hưởng
          </Text>

          <Text style={styles.bannerDesc}>
            Đặt lịch dịch vụ yêu thích của bạn ngay hôm nay.
          </Text>

          <Text style={styles.bannerTag}>
            BEAUTY • SPA • RELAX
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Dịch vụ nổi bật
          </Text>
          <Text style={styles.muted}>
            04 dịch vụ
          </Text>
        </View>

        {SERVICES.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            onPress={() =>
              navigation.navigate('ServiceDetail', { service })
            }
          />
        ))}

        <Text style={styles.footer}>
          BOOKING APP • YOUR RELAXING TIME
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
