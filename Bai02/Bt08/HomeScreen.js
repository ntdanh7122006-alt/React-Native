
import React, { useState } from 'react';
import { View, Text, Image, FlatList } from 'react-native';

import TravelHeader from '../components/TravelHeader';
import DestinationCard from '../components/DestinationCard';
import CategoryList from '../components/CategoryList';

import { destinations, categories } from '../data';
import styles from '../styles';

export default function HomeScreen({
  navigation,
  favorites = [],
  toggleFavorite
}) {
  const [selected, setSelected] = useState('Tất cả');

  const filtered = selected === 'Tất cả'
    ? destinations
    : destinations.filter(item => item.category === selected);

  const openDetail = (item) => {
    // Đi ngược lên Stack Navigator
    let parent = navigation;

    while (parent) {
      const state = parent.getState();

      if (state?.routeNames?.includes('Detail')) {
        parent.navigate('Detail', {
          destination: item
        });
        return;
      }

      parent = parent.getParent();
    }

    console.warn('Không tìm thấy màn hình Detail trong Stack Navigator');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        ListHeaderComponent={
          <>
            <TravelHeader navigation={navigation} />

            <View style={styles.banner}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000'
                }}
                style={styles.bannerImage}
              />

              <Text style={styles.bannerText}>
                Khám phá những vùng đất mới!
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              Danh mục du lịch
            </Text>

            <CategoryList
              categories={categories}
              selected={selected}
              onSelect={setSelected}
            />

            <Text style={styles.sectionTitle}>
              Điểm đến nổi bật
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={favorites.includes(item.id)}
            onFavorite={() => toggleFavorite?.(item.id)}
            onPress={() => openDetail(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 25 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', padding: 20 }}>
            Không có địa điểm phù hợp.
          </Text>
        }
      />
    </View>
  );
}
