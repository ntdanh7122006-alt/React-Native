
import React from 'react';
import { ScrollView, Text, Pressable } from 'react-native';
import { DATES } from '../data';
import styles from '../styles';

export default function DateSelector({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {DATES.map(date => (
        <Pressable
          key={date}
          onPress={() => onSelect(date)}
          style={[
            styles.dateItem,
            selected === date && styles.selectedItem
          ]}
        >
          <Text
            style={[
              styles.dateText,
              selected === date && styles.selectedText
            ]}
          >
            {date}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
