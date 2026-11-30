import React, { useState } from 'react'

const Login = () => {
    let [login,setLogin]=useState({email:"",Password:""})
    useState()
    return (
        <div>
            <form >
                <input type="email" name="email"  value={login.email}  />
                <input type="password" name="password" value={login.Password}  />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default Login