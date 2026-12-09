import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  StatusBar,
} from 'react-native';

import Header from './components/Header';
import DaySelector from './components/DaySelector';
import ScheduleCard from './components/ScheduleCard';

import { days, schedules } from './schedules';
export default function App() {
  const [selectedDay, setSelectedDay] = useState('Mon');

  const filteredSchedules = schedules.filter(
    (item) => item.day === selectedDay
  );

  const selectedDayName = days.find(
    (day) => day.id === selectedDay
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#635BDB"
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />

        <View style={styles.content}>
          <Text style={styles.title}>
            Thời khóa biểu
          </Text>

          <Text style={styles.description}>
            Chọn ngày để xem lịch học của bạn
          </Text>

          <DaySelector
            days={days}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
          />

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Lịch học trong ngày
            </Text>

            <Text style={styles.dayLabel}>
              {selectedDayName?.label}
            </Text>
          </View>

          {filteredSchedules.length > 0 ? (
            filteredSchedules.map((item) => (
              <ScheduleCard
                key={item.id}
                item={item}
              />
            ))
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>📚</Text>

              <Text style={styles.emptyTitle}>
                Không có lịch học!
              </Text>

              <Text style={styles.emptyText}>
                Bạn không có lịch học trong ngày này.
              </Text>
            </View>
          )}

          <Text style={styles.footer}>
            ScheduleApp © 2026
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#252540',
  },
  description: {
    fontSize: 14,
    color: '#85859A',
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252540',
  },
  dayLabel: {
    color: '#635BDB',
    fontWeight: 'bold',
  },
  empty: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyIcon: {
    fontSize: 35,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#635BDB',
    marginTop: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#85859A',
    marginTop: 10,
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: '#9999AA',
    fontSize: 12,
    marginTop: 20,
    marginBottom: 20,
  },
});