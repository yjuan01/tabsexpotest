import { Tabs } from 'expo-router';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarStyle: {
        backgroundColor: '#f4f4f4',
        borderTopWidth: 8,
        borderTopColor: '#eee',
        height: 70,
        paddingTop: 5,
        shadowColor: '#2065db85',
        shadowOffset: {
           width: 0, 
           height: -10 
        },
        shadowOpacity: 1,
        shadowRadius: 30,
        elevation: 5
        }
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: () => <Image style={s.iconTab} source={require('@/assets/icons8-home.gif')}/>
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          headerShown: false,
          tabBarIcon: () => <Image style={s.iconTab} source={require('@/assets/icons8-search.gif')}/>
        }}
      />
      <Tabs.Screen 
        name='List' 
        options={{
          title: 'List',
          headerShown: false,
          tabBarIcon: () => <Image style={s.iconTab} source={require('@/assets/icons8-bullet-list.gif')}/>
        }} 
      />
    </Tabs>
    
  );
}

const s = StyleSheet.create({
  iconTab: {
    width: 30,
    height: 30
  }
})