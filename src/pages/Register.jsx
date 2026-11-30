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
        <div>
         <h1>Register</h1>
         <form onSubmit={handleSubmit}>
            <input type="text"  placeholder='enter name' name='name' value={user.name} onChange={(e)=>setUser({...user,name:e.target.value})}/><br/>
            <input type="email" placeholder='enter email' name='email' value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})}/><br/><br/>
            <input type="password"  placeholder='enter password' name='password' value={user.Password} onChange={(e)=>setUser({...user,Password:e.target.value})}/><br/><br/>
            <input type="password"  placeholder='enter confirms password' name='cpassword' value={user.confirmPass} onChange={(e)=>setUser({...user,confirmPass:e.target.value})}/>
            <button type='submit'>Submit</button>
            

         </form>

        </div>
    )
}

export default Register