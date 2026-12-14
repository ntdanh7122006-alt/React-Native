
import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import styles from '../styles';

export default function CategoryList({
  categories,
  selected,
  onSelect
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryRow}
    >
      {categories.map(category => (
        <Pressable
          key={category}
          style={[
            styles.categoryButton,
            selected === category && styles.categoryActive
          ]}
          onPress={() => onSelect(category)}
        >
          <Text
            style={[
              styles.categoryText,
              selected === category && styles.categoryTextActive
            ]}
          >
            {category}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
