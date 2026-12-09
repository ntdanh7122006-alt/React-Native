
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  Animated,
  StyleSheet,
} from 'react-native';

export default function AnimatedMessage({ visible }) {

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const translateY = useRef(
    new Animated.Value(40)
  ).current;

  useEffect(() => {

    Animated.parallel([

      Animated.timing(opacity, {
        toValue: visible ? 1 : 0,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(translateY, {
        toValue: visible ? 0 : 40,
        duration: 500,
        useNativeDriver: true,
      }),

    ]).start();

  }, [visible]);

  return (
    <Animated.View
      style={[
        styles.message,
        {
          opacity: opacity,
          transform: [
            { translateY: translateY }
          ],
        },
      ]}
    >

      <Text style={styles.title}>
        🎉 CHÚC MỪNG!
      </Text>

      <Text style={styles.subtitle}>
        Bạn đã hoàn thành mục tiêu hôm nay!
      </Text>

    </Animated.View>
  );
}

const styles = StyleSheet.create({

  message: {
    backgroundColor: '#D8F8E5',
    padding: 22,
    borderRadius: 18,
    marginTop: 25,
    alignItems: 'center',
  },

  title: {
    color: '#16834A',
    fontSize: 22,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#16834A',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
  },

});
