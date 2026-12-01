import React, { useContext } from 'react'
import { context } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
const Profile = () => {
  let navigate=useNavigate()
  function handleLogout(){
    navigate("/")
  }
  let {userData,task}=useContext(context)
  console.log(userData)
  console.log(task)


  return (
     <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-96">
        <h1 className="text-2xl font-bold text-purple-900 mb-2 text-center">
            profile</h1>
     <h2>{userData[0]?.name}</h2>
<p>{userData[0]?.email}</p>

<h2>{task[0]?.task}</h2>
<p>{task[0]?.status}</p>
    <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md">Logout</button>

    </div>
    </div>
  )
}

export default Profile
