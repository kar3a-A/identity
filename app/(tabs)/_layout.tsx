
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { Colors} from '@/constants/theme'


export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{ 
        tabBarShowLabel: false,
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.grey,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: 'transparent',
          borderTopColor: 'transparent',
        },
       }}
    >
        <Tabs.Screen name='index'
          options={{ tabBarIcon: ({size, color})=> <Ionicons name='home' 
          size={size} color={color} /> }}/>
        <Tabs.Screen name='create'
          options={{  tabBarIcon: ({size,color})=> <Ionicons name='add-circle' size={size} color={Colors.green}/> }}/>
        <Tabs.Screen name='notification'
          options={{  tabBarIcon: ({size, color})=> <Ionicons name='notifications' size={size} color={Colors.grey} /> }}/>
        <Tabs.Screen name='bookmarks' 
          options={{  tabBarIcon: ({size, color})=> <Ionicons name='bookmark' size={size} color={Colors.rose} /> }} />
        <Tabs.Screen name='profile' 
          options={{  tabBarIcon: ({size, color})=> <Ionicons name='person' size={size} color={Colors.secondary} /> }}/>
    </Tabs>

  )
}