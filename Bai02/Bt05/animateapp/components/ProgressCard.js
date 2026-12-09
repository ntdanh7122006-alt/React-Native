
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ProgressCard({ progress }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        🎯 Mục tiêu hôm nay
      </Text>

      <Text style={styles.subtitle}>
        Học React Native trong 2 giờ
      </Text>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressBar,
            { width: `${progress}%` },
          ]}
        />
      </View>

      <Text style={styles.percent}>
        {progress}% hoàn thành
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 20,
    marginVertical: 25,
    elevation: 5,
  },

  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#7257E8',
  },

  subtitle: {
    fontSize: 15,
    color: '#777777',
    marginTop: 12,
  },

  progressBackground: {
    height: 12,
    backgroundColor: '#E8E2FF',
    borderRadius: 20,
    marginTop: 25,
    overflow: 'hidden',
  },

  progressBar: {
    height: 12,
    backgroundColor: '#7257E8',
    borderRadius: 20,
  },

  percent: {
    textAlign: 'right',
    marginTop: 12,
    fontWeight: 'bold',
    color: '#7257E8',
  },
});
