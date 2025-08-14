import { View, Text, Pressable } from "react-native";
import React from "react";
import { Slot, } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import FooterNav from "../components/FooterNav";
import { AuthProvider } from "@/context/AuthContext";
import '../global.css'


const RootLayout = () => {
  

  return (
    <AuthProvider>
       <Slot/>    {/*stack danna one na. slot danna mekata awilla screen load wunama athi hinda */}
    </AuthProvider>
      
  );
};

export default RootLayout;
