
import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';

import Header from './Header';
import Main from './Main';
import Footer from './Footer';

export default function Home() {
  return (
    <ScrollView style={s.container}>
      <Header />
      <Main />
      <Footer />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8EF'
  }
});
