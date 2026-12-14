
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import FavoriteScreen from '../screens/FavoriteScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator({
  favorites,
  toggleFavorite
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#087E8B',
        tabBarInactiveTintColor: '#98A2B3',
        tabBarStyle: {
          height: 62,
          paddingBottom: 8,
          paddingTop: 5
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home',
            Favorites: 'heart',
            Profile: 'person'
          };

          return (
            <Ionicons
              name={icons[route.name]}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen
        name="Home"
        options={{ title: 'Trang chủ' }}
      >
        {props => (
          <HomeScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Favorites"
        options={{ title: 'Yêu thích' }}
      >
        {props => (
          <FavoriteScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Cá nhân' }}
      />
    </Tab.Navigator>
  );
}
