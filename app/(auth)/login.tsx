import { login } from '@/services/authService';
import { useRouter } from 'expo-router';
import React, { useState } from 'react'
import { ActivityIndicator, Alert, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native'

const Login = () => {
      const router = useRouter();
      const [email, setEmail] = useState<string>("");
      const [password, setPassword] = useState<string>("");
      const [isLoading, setIsLoading] = useState(false);

      const handleLogin = async () => {
        setIsLoading(true)
        if(!email){
           Alert.alert('Alert Title', 'My Alert Msg', [
            {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
            },
            {text: 'OK', onPress: () => console.log('OK Pressed')},
        ]);
        }
             await login(email,password)
                .then((res)=>{
                    router.push("/home")
                 }).catch((err)=>{
                    console.error(err)
                    Alert.alert('Alert Title', 'My Alert Msg', [
                    {
                        text: 'Cancel',
                        onPress: () => console.log('Cancel Pressed'),
                        style: 'cancel',
                    },
                    {text: 'OK', onPress: () => console.log('OK Pressed')},
                    ]);
                    
                 } 
                 ).finally(()=> {
                    setIsLoading(false)
                 })

      }

  return (
     <View className="flex-1 bg-white px-6 justify-center">
      {/* Title */}
      <Text className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Login to Task Manager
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
      <TouchableOpacity onPress={handleLogin}
       className="bg-blue-600 py-3 rounded-xl shadow-md mb-4">
        {isLoading? (
            <ActivityIndicator color="#fff"/>
        ):(
            <Text className="text-white text-lg font-semibold text-center">
            Login
            </Text>
        )}
        
      </TouchableOpacity>

      {/* Register Link */}
      <Pressable onPress={()=>router.push("/register")}>
        <Text className="text-center text-gray-500">
          Don’t have an account?{" "}
          <Text className="text-blue-600 font-semibold">Register</Text>
        </Text>
      </Pressable>
    </View>
  )
}

export default Login