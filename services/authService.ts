import { auth } from "@/firebase"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"

export const register = (eamil:string , password:string) => {
    return createUserWithEmailAndPassword(auth, eamil, password);

}

export const login = (eamil:string , password:string) => {
    return signInWithEmailAndPassword(auth, eamil, password);
}

export const logout = () => {
    return signOut(auth);
}