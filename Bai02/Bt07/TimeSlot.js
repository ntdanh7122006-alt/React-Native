
import React from 'react';
import { Text, Pressable } from 'react-native';
import styles from '../styles';

export default function TimeSlot({ time, selected, onSelect }) {
  return (
    <Pressable
      onPress={onSelect}
      style={[
        styles.timeItem,
        selected && styles.selectedItem
      ]}
    >
      <Text
        style={[
          styles.timeText,
          selected && styles.selectedText
        ]}
      >
        {time}
      </Text>
    </Pressable>
  );
}
