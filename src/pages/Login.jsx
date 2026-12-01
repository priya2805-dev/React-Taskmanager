import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    let [login,setLogin]=useState({email:"",Password:""})
    let [loginMessage, setLoginMessage]=useState("")
    let navigate=useNavigate()

    function handleSubmit(e){
        e.preventDefault()

        // console.log(login.email,login.Password)
      let registeredUser=  JSON.parse(localStorage.getItem("registersUser"))

      if(!registeredUser){
        setLoginMessage("please register first")
        return
      }
    if ( 
        login.email!== registeredUser.email||
        login.Password!== registeredUser.Password
    )
    {
        setLoginMessage("INvalid email or Password")
        return
    }
    setLoginMessage("")

        localStorage.setItem("user",JSON.stringify(registeredUser))
        navigate("/profile")
    }
   
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
            <div className='bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-96'>
                <h1  className='text-2xl font-bold text-purple-900 mb-2 text-center'>Login</h1>
                <form onSubmit={handleSubmit} aria-autocomplete='off'>
                <input type="email" name="email"  value={login.email}  autoComplete="off" onChange={(e)=>setLogin({...login,email:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
                <input type="password" name="password" value={login.Password} autoComplete="new-password" onChange={(e)=>setLogin({...login,Password:e.target.value})} className='w-full bg-gray-50 p-2 outline-none rounded-sm border border-gray-300 placeholder-gray-400 text-sm my-3'/>
                {loginMessage || (<p className="text-red-500 text-sm mb-2">
                            {loginMessage}
                        </p>)}
                <button type='submit'  className='w-full bg-purple-800 text-white p-2 rounded-md font-semibold hover:bg-purple-900 cursor-pointer'>Submit</button>
            </form>
            </div>
        </div>
    )
}

export default Login