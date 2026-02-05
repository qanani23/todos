import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

const TabsLayout = () => {
  return (
    <Tabs
        screenOptions={{
            tabBarActiveTintColor: 'tomato',
            tabBarInactiveTintColor: 'green',
            tabBarStyle: {
                backgroundColor: 'white',
                borderTopWidth: 1,
                borderTopColor: 'black',
                height: 90,
                paddingBottom: 30,
                paddingTop: 10,
            
            },

            tabBarLabelStyle: {

                fontSize: 16,
                fontWeight: '600',
            },

            headerShown: false,
        }}
    >
       <Tabs.Screen 
       name="index" 
       options={{title: "Todos", 
       tabBarIcon: ({color,size}) => <Ionicons name='flash-outline' color={color} size={size}/>,
       }} />   

        <Tabs.Screen 
       name="settings" 
       options={{title: "settings", 
       tabBarIcon: ({color,size}) => <Ionicons name='cog-outline' color={color} size={size}/>,
       }} />
    </Tabs>
  )
}

export default TabsLayout