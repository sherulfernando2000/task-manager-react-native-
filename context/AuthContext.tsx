import { View, Text } from 'react-native'
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, User } from 'firebase/auth'
import { auth } from '@/firebase';

const AuthContext = createContext<{user:User | null; loading: boolean}>({
    user: null,
    loading: true
})

const AuthProvider = ({children}:{children: ReactNode})=>{
    const [user, setUser] = useState<User| null>(null);
    const [loading, setIsLoading] = useState<boolean>(true)


    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user)=> {
                setUser(user?? null)
                setIsLoading(false)
        })

        return unsubscribe
    },[])
    
    // const login = () => {
    //     setUser(true)
    // }

    // const logout = () => {
    //     setIsUser(false)
    // }


    return (
        <AuthContext.Provider value={{user,loading}}>{children}</AuthContext.Provider>
    ) 
}


const useAuth = () => {
    return useContext(AuthContext);
}


export {AuthProvider, useAuth}
