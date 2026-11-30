import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    let [user,setUser]=useState({name:"",email:"",Password:"",confirmPass:""})
    let naviagte=useNavigate()

    function handleSubmit(e){
        e.preventDefault()

        if(user.Password!==user.confirmPass){
            alert("password dosent match")
        }
        else{
            alert("registered successfully")
            naviagte("/login")

        }
        console.log(user)
    }
    
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
         <div className='bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-96'>
        <h1 className='text-2xl font-bold text-purple-900 mb-2 text-center'>Registration</h1>
             <form onSubmit={handleSubmit} >
            <input type="text"  placeholder='enter name' name='name' value={user.name} onChange={(e)=>setUser({...user,name:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
            <input type="email" placeholder='enter email' name='email' value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
            <input type="password"  placeholder='enter password' name='password' value={user.Password} onChange={(e)=>setUser({...user,Password:e.target.value })} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
            <input type="password"  placeholder='enter confirms password' name='cpassword' value={user.confirmPass} onChange={(e)=>setUser({...user,confirmPass:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
            <button type='submit' className='w-full bg-purple-800 text-white p-2 rounded-md font-semibold hover:bg-purple-900 cursor-pointer'>Submit</button>
             </form>
         </div>

        
        </div>
    )
}

export default Register