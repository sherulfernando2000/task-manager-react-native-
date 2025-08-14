import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const DashboardLayout = () => {
    const tabs = [
        {label:'Home', name: 'home', icon:<MaterialIcons name="home-filled" size={24} color="black" />},
        {label:'Profile', name: 'profile', icon:<MaterialIcons name="person" size={24} color="black" />},
        {label:'Setting', name: 'setting', icon:<MaterialIcons name="settings" size={24} color="black" />},
        {label:'Task', name: 'task', icon:<MaterialIcons name="check-circle" size={24} color="black" />},
    
    ]

  return (
    <Tabs 
     screenOptions={{ 
        tabBarActiveTintColor: 'black' 
    
        }}
    >
       {tabs.map(({name,label,icon})=> (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title: label,
            tabBarIcon: ({color,size}) => (
                icon
            )
          }}
        />
       ))} 
      
    </Tabs>
  )
}

export default DashboardLayout