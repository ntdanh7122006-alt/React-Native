
import React, { useState } from 'react';
import { View, Text, Switch } from 'react-native';
import TravelHeader from '../components/TravelHeader';
import styles from '../styles';

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <TravelHeader navigation={navigation} title="Cài đặt" />

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>
          Cài đặt ứng dụng
        </Text>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: 15
        }}>
          <Text style={styles.infoText}>Thông báo</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
          />
        </View>

        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: 15
        }}>
          <Text style={styles.infoText}>Chế độ tối</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
          />
        </View>

        <Text style={styles.infoText}>
          Phiên bản ứng dụng: 1.0.0
        </Text>
      </View>
    </View>
  );
}
