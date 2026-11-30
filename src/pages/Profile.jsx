import React from 'react'

const Profile = () => {
    
    let user=JSON.parse(localStorage.getItem("user"))
    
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