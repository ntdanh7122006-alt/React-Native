
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles';

export default function TravelHeader({
  navigation,
  title = 'TravellingApp'
}) {
  const openMenu = () => {
    let currentNavigation = navigation;

    while (currentNavigation) {
      if (typeof currentNavigation.openDrawer === 'function') {
        currentNavigation.openDrawer();
        return;
      }

      currentNavigation = currentNavigation.getParent?.();
    }

    console.warn('Không tìm thấy Drawer Navigator');
  };

  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>{title}</Text>
          <Text style={styles.headerSub}>
            Khám phá thế giới cùng chúng tôi
          </Text>
        </View>

        <Pressable
          style={styles.menuButton}
          onPress={openMenu}
          hitSlop={12}
        >
          <Ionicons name="menu" size={30} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}
