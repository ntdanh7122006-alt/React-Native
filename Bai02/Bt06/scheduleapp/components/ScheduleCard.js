import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScheduleCard({ item }) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.colorLine,
          { backgroundColor: item.color },
        ]}
      />

      <View style={styles.content}>
        <Text style={styles.time}>
          {item.time}
        </Text>

        <Text style={styles.subject}>
          {item.subject}
        </Text>

        <Text style={styles.info}>
          Phòng học: {item.room}
        </Text>

        <Text style={styles.info}>
          Giảng viên: {item.teacher}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 3,
  },
  colorLine: {
    width: 6,
  },
  content: {
    padding: 17,
    flex: 1,
  },
  time: {
    color: '#635BDB',
    fontSize: 13,
    fontWeight: 'bold',
  },
  subject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252540',
    marginTop: 8,
    marginBottom: 10,
  },
  info: {
    color: '#77778A',
    fontSize: 13,
    marginTop: 5,
  },
});