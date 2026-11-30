import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    let [login,setLogin]=useState({email:"",Password:""})
    let navigate=useNavigate()

    function handleSubmit(e){
        e.preventDefault()
        console.log(login.email,login.Password)
        localStorage.setItem("user",JSON.stringify(login))
        navigate("/profile")
    }
   
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
            <div className='bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-96'>
                <h1  className='text-2xl font-bold text-purple-900 mb-2 text-center'>Login</h1>
                <form onSubmit={handleSubmit}>
                <input type="email" name="email"  value={login.email}  onChange={(e)=>setLogin({...login,email:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
                <input type="password" name="password" value={login.Password}  onChange={(e)=>setLogin({...login,Password:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
                <button type='submit'  className='w-full bg-purple-800 text-white p-2 rounded-md font-semibold hover:bg-purple-900 cursor-pointer'>Submit</button>
            </form>
            </div>
        </div>
    )
}

export default Login