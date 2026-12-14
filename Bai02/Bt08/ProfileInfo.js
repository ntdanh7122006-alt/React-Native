
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles';

export default function ProfileInfo() {
  return (
    <View style={styles.profileBox}>
      <View
        style={[
          styles.avatar,
          {
            backgroundColor: '#087E8B',
            justifyContent: 'center',
            alignItems: 'center'
          }
        ]}
      >
        <Ionicons name="person" size={65} color="#FFFFFF" />
      </View>

      <Text style={styles.profileName}>Nguyễn Thành Danh</Text>
      <Text style={styles.profileText}>Sinh viên</Text>
      <Text style={styles.profileText}>
        Email: ntdanh7122006@gmail.com
      </Text>
      <Text style={styles.profileText}>
        Sở thích: Du lịch, khám phá
      </Text>
    </View>
  );
}
