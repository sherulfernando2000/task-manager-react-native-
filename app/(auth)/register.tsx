import { View, Text, TextInput, TouchableOpacity, Pressable, Alert, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router'
import { register } from '@/services/authService';

const Register = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async () => {
        setIsLoading(true)
        if(!email){

        }
         await register(email,password)
         .then((res)=>{
            router.back()
         }).catch((err)=>{
            console.error(err)
            Alert.alert("Registration failed")
         } 
         ).finally(()=> {
            setIsLoading(false)
         })
        
    }


  return (
    <View className="flex-1 bg-white px-6 justify-center">
          {/* Title */}
          <Text className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Register to Task Manager
          </Text>
    
          {/* Email Input */}
          <TextInput
            placeholder="Email"
            placeholderTextColor="#9ca3af"
            className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base text-gray-800"
            onChangeText={setEmail}
          />
    
          {/* Password Input */}
          <TextInput
            placeholder="Password"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            className="border border-gray-300 rounded-xl px-4 py-3 mb-6 text-base text-gray-800"
            onChangeText={setPassword}
          />
    
          {/* Login Button */}
          <TouchableOpacity 
          onPress={handleRegister}
          className="bg-blue-600 py-3 rounded-xl shadow-md mb-4">
            {isLoading? (
                <ActivityIndicator color="#fff"/>
            ):(
                <Text className="text-white text-lg font-semibold text-center">
                    Register
                </Text>
            )}
            
          </TouchableOpacity>
    
          {/* Register Link */}
          <Pressable onPress={()=>router.back()}>
            <Text className="text-center text-gray-500">
               have an account?{" "}
              <Text className="text-blue-600 font-semibold">Login</Text>
            </Text>
          </Pressable>
        </View>
  )
}

export default Register