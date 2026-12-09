import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.appName}>SCHEDULE APP</Text>
      <Text style={styles.title}>Thời khóa biểu cá nhân</Text>
      <Text style={styles.student}>
        Nguyễn Thành Danh · Sinh viên
      </Text>
      <Text style={styles.greeting}>
        Chúc bạn một ngày học tập hiệu quả!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#635BDB',
    padding: 25,
    paddingTop: 45,
    paddingBottom: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  appName: {
    color: '#DCD9FF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 12,
  },
  student: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 10,
  },
  greeting: {
    color: '#E5E2FF',
    fontSize: 13,
    marginTop: 15,
  },
});