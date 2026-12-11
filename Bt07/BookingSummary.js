
import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles';

export default function BookingSummary({
  service,
  name,
  date,
  time
}) {
  return (
    <View style={styles.summary}>
      <Text style={styles.summaryTitle}>
        THÔNG TIN ĐẶT LỊCH
      </Text>

      <Text style={styles.summaryText}>
        Dịch vụ: {service.name}
      </Text>

      <Text style={styles.summaryText}>
        Khách hàng: {name}
      </Text>

      <Text style={styles.summaryText}>
        Ngày: {date}
      </Text>

      <Text style={styles.summaryText}>
        Giờ: {time}
      </Text>

      <Text style={styles.summaryPrice}>
        Tổng tiền: {service.price}
      </Text>
    </View>
  );
}
