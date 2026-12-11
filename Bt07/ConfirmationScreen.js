
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  SafeAreaView
} from 'react-native';

import BookingSummary from '../components/BookingSummary';
import styles from '../styles';

export default function ConfirmationScreen({ route, navigation }) {
  const { service, name, date, time } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.successIcon}>
          <Text style={styles.checkMark}>✓</Text>
        </View>

        <Text style={styles.successTitle}>
          ĐẶT LỊCH THÀNH CÔNG!
        </Text>

        <Text style={styles.mutedCenter}>
          Cảm ơn bạn đã tin tưởng sử dụng dịch vụ.
        </Text>

        <BookingSummary
          service={service}
          name={name}
          date={date}
          time={time}
        />

        <Text style={styles.note}>
          Đây là ứng dụng đặt lịch giả lập phục vụ bài tập React Native.
        </Text>

        <Pressable
          style={styles.mainButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            THAY ĐỔI LỊCH HẸN
          </Text>
        </Pressable>

        <Pressable
          style={styles.homeButton}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.homeButtonText}>
            VỀ TRANG CHỦ
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
