import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import { getTasks } from '@/services/taskService'

const TaskLayout = () => {
  const handleFetchData = async() => {
    try {
      const task = await getTasks()
      console.log(`tasks `,task)
    } catch (error) {
      console.log(error)
    }
 
  }

  useEffect(()=>{
      handleFetchData()
  },[])

  return (
    <View>
      <Text>_layout</Text>
    </View>
  )
}

export default TaskLayout