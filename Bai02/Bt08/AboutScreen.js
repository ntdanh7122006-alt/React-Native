
import React from 'react';
import { View, Text } from 'react-native';
import TravelHeader from '../components/TravelHeader';
import styles from '../styles';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader navigation={navigation} title="Giới thiệu" />

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>
          TravellingApp
        </Text>

        <Text style={styles.infoText}>
          TravellingApp là ứng dụng hỗ trợ người dùng
          khám phá những địa điểm du lịch nổi bật tại Việt Nam.
          {'\n\n'}
          Ứng dụng cung cấp thông tin địa điểm, hình ảnh,
          giá tham khảo và chức năng lưu địa điểm yêu thích.
          {'\n\n'}
          Mục tiêu là giúp người dùng dễ dàng tìm kiếm
          và lên ý tưởng cho những chuyến đi.
        </Text>
      </View>
    </View>
  );
}
