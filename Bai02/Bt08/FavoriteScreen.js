
import React from 'react';
import { View, Text, FlatList } from 'react-native';
import FavoriteCard from '../components/FavoriteCard';
import TravelHeader from '../components/TravelHeader';
import { destinations } from '../data';
import styles from '../styles';

export default function FavoriteScreen({
  navigation,
  favorites = [],
  toggleFavorite
}) {
  const favoriteItems = destinations.filter(item =>
    favorites.includes(item.id)
  );

  return (
    <View style={styles.container}>
      <TravelHeader
        navigation={navigation}
        title="Địa điểm yêu thích"
      />

      <FlatList
        data={favoriteItems}
        keyExtractor={item => item.id}
        contentContainerStyle={{
          paddingTop: 15,
          paddingBottom: 20
        }}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            isFavorite={true}
            onFavorite={() => toggleFavorite(item.id)}
           onPress={() => {
  const stackNavigation = navigation.getParent()?.getParent();

  stackNavigation?.navigate('Detail', {
    destination: item
  });
}}
          />
        )}
        ListEmptyComponent={
          <Text style={{
            textAlign: 'center',
            marginTop: 50,
            fontSize: 16
          }}>
            Bạn chưa có địa điểm yêu thích nào.
          </Text>
        }
      />
    </View>
  );
}
