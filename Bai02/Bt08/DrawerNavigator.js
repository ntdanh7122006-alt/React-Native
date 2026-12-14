
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import TabNavigator from './TabNavigator';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ContactScreen from '../screens/ContactScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator({
  favorites,
  toggleFavorite
}) {
  return (
    <Drawer.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        drawerActiveTintColor: '#087E8B',
        drawerLabelStyle: {
          fontSize: 15
        },
        drawerIcon: ({ color, size }) => {
          const icons = {
            MainTabs: 'apps',
            About: 'information-circle',
            Settings: 'settings',
            Contact: 'call'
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
      <Drawer.Screen
        name="MainTabs"
        options={{ title: 'Trang chính' }}
      >
        {props => (
          <TabNavigator
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{ title: 'Giới thiệu' }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Cài đặt' }}
      />

      <Drawer.Screen
        name="Contact"
        component={ContactScreen}
        options={{ title: 'Liên hệ' }}
      />
    </Drawer.Navigator>
  );
}
