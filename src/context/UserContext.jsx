import { createContext, useEffect, useState } from "react";

export let context=createContext()
export let UserProvider=({children})=>{
  let [userData,setUseraData]=useState([])
  let [task,setTask]=useState([])

  useEffect(()=>{

    fetch("http://localhost:3000/tasks")
    .then(res=>res.json())
    .then(data=>{
      setTask(data)
      console.log(data)
    })

     fetch("http://localhost:3000/users")
    .then(res=>res.json())
    .then(data=>{
    setUseraData(data)
      console.log(data)
    })


  },[])
  return(
    <context.Provider value={{userData,task}}>
      {children}
    </context.Provider>
  )
}