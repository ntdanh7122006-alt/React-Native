
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  Pressable,
  SafeAreaView
} from 'react-native';

import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import { TIMES, DATES } from '../data';
import styles from '../styles';

export default function BookingScreen({ route, navigation }) {
  const { service } = route.params;

  const [name, setName] = useState('');
  const [date, setDate] = useState(DATES[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [error, setError] = useState('');

  const confirmBooking = () => {
    if (!name.trim()) {
      setError('Vui lòng nhập họ tên khách hàng!');
      return;
    }

    navigation.navigate('Confirmation', {
      service,
      name: name.trim(),
      date,
      time
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>
          Đặt lịch dịch vụ
        </Text>

        <Text style={styles.muted}>
          Hoàn thành thông tin để đặt lịch của bạn.
        </Text>

        <View style={styles.selectedService}>
          <Image
            source={{ uri: service.image }}
            style={styles.smallImage}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.serviceName}>
              {service.name}
            </Text>

            <Text style={styles.price}>
              {service.price}
            </Text>

            <Text style={styles.muted}>
              {service.duration}
            </Text>
          </View>
        </View>

        <Text style={styles.subTitle}>
          1. Họ tên khách hàng
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập họ và tên của bạn..."
          value={name}
          onChangeText={value => {
            setName(value);
            setError('');
          }}
        />

        {error !== '' && (
          <Text style={styles.error}>{error}</Text>
        )}

        <Text style={styles.subTitle}>
          2. Chọn ngày đặt lịch
        </Text>

        <DateSelector
          selected={date}
          onSelect={setDate}
        />

        <Text style={styles.subTitle}>
          3. Chọn giờ đặt lịch
        </Text>

        <View style={styles.timeGrid}>
          {TIMES.map(t => (
            <TimeSlot
              key={t}
              time={t}
              selected={time === t}
              onSelect={() => setTime(t)}
            />
          ))}
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>
            TÓM TẮT ĐẶT LỊCH
          </Text>

          <Text style={styles.summaryText}>
            Ngày: {date}
          </Text>

          <Text style={styles.summaryText}>
            Giờ: {time}
          </Text>

          <Text style={styles.summaryPrice}>
            {service.price}
          </Text>
        </View>

        <Pressable
          style={styles.mainButton}
          onPress={confirmBooking}
        >
          <Text style={styles.buttonText}>
            XÁC NHẬN ĐẶT LỊCH
          </Text>
        </Pressable>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>
            ← Quay lại chọn dịch vụ
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
