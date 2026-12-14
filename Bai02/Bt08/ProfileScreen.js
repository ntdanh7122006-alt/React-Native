
import React from 'react';
import { View, Text } from 'react-native';
import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';
import styles from '../styles';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader
        navigation={navigation}
        title="Thông tin cá nhân"
      />

      <Text style={styles.sectionTitle}>
        Hồ sơ của tôi
      </Text>

      <ProfileInfo />

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Giới thiệu</Text>
        <Text style={styles.infoText}>
          Chào mừng bạn đến với TravellingApp.
          Đây là ứng dụng giúp bạn khám phá các địa điểm
          du lịch và lưu lại những nơi yêu thích.
        </Text>
      </View>
    </View>
  );
}
