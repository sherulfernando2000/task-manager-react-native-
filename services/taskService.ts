import { api } from "./config/api"

export const getTasks = async() => {
   const res =  await api.get("/tasks")
   return res.data
}

export const addTask = (task:{
    titile: string
    description?: string
})=> {
    const res = api.post("/tasks",task)
    return res
}