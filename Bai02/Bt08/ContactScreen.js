
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TravelHeader from '../components/TravelHeader';
import styles from '../styles';

export default function ContactScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader navigation={navigation} title="Liên hệ" />

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>
          Thông tin liên hệ
        </Text>

        <Text style={styles.infoText}>
          Chúng tôi luôn sẵn sàng hỗ trợ bạn.
        </Text>

        <Text style={styles.infoText}>
          <Ionicons name="mail" size={18} color="#087E8B" />
          {'  '}Email: support@travellingapp.com
        </Text>

        <Text style={styles.infoText}>
          <Ionicons name="call" size={18} color="#087E8B" />
          {'  '}Điện thoại: 0123 456 789
        </Text>

        <Text style={styles.infoText}>
          <Ionicons name="location" size={18} color="#087E8B" />
          {'  '}Địa chỉ: Việt Nam
        </Text>
      </View>
    </View>
  );
}

