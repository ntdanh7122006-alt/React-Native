
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

// IMPORT COMPONENT
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

export default function App() {

  // QUẢN LÝ TIẾN ĐỘ
  const [progress, setProgress] = useState(0);

  // HÀM BẮT ĐẦU HỌC
  const startLearning = () => {

    setProgress(oldProgress =>
      Math.min(oldProgress + 25, 100)
    );

  };

  // HÀM LÀM LẠI
  const resetProgress = () => {
    setProgress(0);
  };

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <Text style={styles.logo}>
        ✨ AnimateApp
      </Text>

      <Text style={styles.heading}>
        Hành trình học tập
      </Text>

      <Text style={styles.description}>
        Mỗi ngày một chút, thành công mỗi ngày!
      </Text>

      {/* COMPONENT TIẾN ĐỘ */}
      <ProgressCard progress={progress} />

      {/* COMPONENT NÚT BẮT ĐẦU */}
      {progress < 100 && (
        <ActionButton
          onPress={startLearning}
        />
      )}

      {/* COMPONENT THÔNG BÁO */}
      <AnimatedMessage
        visible={progress === 100}
      />

      {/* NÚT HỌC LẠI */}
      {progress === 100 && (
        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetProgress}
        >
          <Text style={styles.resetText}>
            🔄 HỌC LẠI TỪ ĐẦU
          </Text>
        </TouchableOpacity>
      )}

      <Text style={styles.footer}>
        KEEP GOING • NEVER GIVE UP ❤️
      </Text>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F0FF',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#7257E8',
    textAlign: 'center',
  },

  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginTop: 15,
  },

  description: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    marginTop: 10,
  },

  resetButton: {
    backgroundColor: '#333333',
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    alignItems: 'center',
  },

  resetText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#999999',
    marginTop: 35,
    fontSize: 12,
  },

});
