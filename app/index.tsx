import { Link, Redirect, useRouter } from 'expo-router'
import React, { useEffect } from 'react'
import { ActivityIndicator, Text, Touchable, TouchableOpacity, View } from 'react-native'
import '../global.css'
import { useAuth } from '@/context/AuthContext'

const Index = () => {
  
  const router = useRouter();
  const {user, loading} =  useAuth();

  useEffect(()=> {
    if (!loading) {
      if(user) router.replace("/home")
        else router.replace("/login")
      
    }
  },[user, loading])

  if (loading) {
    return (
      <View className='flex-1 w-full justify-center items-center'>
        <ActivityIndicator size="large"></ActivityIndicator>
      </View>
    )
  }else{
    return null
  }

  // return(
  //   <View className='flex-1 w-full justify-center items-center'> 
  //     <Text className='text-4xl'>
  //       Hello
  //     </Text>
  //     <TouchableOpacity 
  //       onPress={()=> router.push("/login")}
  //       className='bg-blue-500 px-6 py-6'>
  //       <Text className='text-4xl'>Go</Text>
  //     </TouchableOpacity>
  //   </View>

  // ) 
}

export default Index