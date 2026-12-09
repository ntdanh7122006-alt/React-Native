
import React, { useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

export default function ActionButton({ onPress }) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const handlePress = () => {

    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),

      Animated.timing(scale, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    onPress();
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale: scale }],
      }}
    >
      <TouchableOpacity
        style={styles.button}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          🚀 BẮT ĐẦU HỌC
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: '#7257E8',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 4,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

});
