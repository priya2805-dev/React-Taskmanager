import React, { useEffect, useState } from 'react'

const Profile = () => {
    let [userData,setUserData]=useState([])
    let [task,setTask]=useState([])
    let user=JSON.parse(localStorage.getItem("user"))

    useEffect(()=>{
        fetch("/db/db.json")
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
            setUserData(data.users)
             setTask(data.tasks)})
        
    },[])
    
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
        <div className='bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-96'>
            <h1 className='text-2xl font-bold text-purple-900 mb-2 text-center'>Profile</h1>
          <p>{user.email}</p>
          <p>{user.Password}</p>
          
          </div>
        </div>
    )
}

export default Profile