import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function DaySelector({
  days,
  selectedDay,
  onSelectDay,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {days.map((day) => {
        const active = selectedDay === day.id;

        return (
          <TouchableOpacity
            key={day.id}
            style={[
              styles.day,
              active && styles.activeDay,
            ]}
            onPress={() => onSelectDay(day.id)}
          >
            <Text
              style={[
                styles.dayText,
                active && styles.activeText,
              ]}
            >
              {day.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 10,
  },
  day: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E8E8F0',
  },
  activeDay: {
    backgroundColor: '#635BDB',
    borderColor: '#635BDB',
  },
  dayText: {
    color: '#55556A',
    fontSize: 14,
    fontWeight: 'bold',
  },
  activeText: {
    color: '#FFFFFF',
  },
});