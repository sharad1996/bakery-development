

import React from 'react'

import { useState } from 'react';
import { post } from '../Services/ApiEndPoints';

const Register = () => {

    const [name,setName] = useState("") ;

    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");


    const [role,setRole] = useState("");



    async function handleSubmit(e){


      e.preventDefault();

      console.log(name,email,password,role);


      try {

        const res = await post('/api/auth/register',{name,email,password,role});

        console.log("res",res) ;
        

      } catch (error) {

        console.log(error) ;


      }




    }



  return (
    <div>

      <form onClick={handleSubmit}>

          <div>
              <label htmlFor='name' >Name</label>
              <input onChange={(e)=>setName(e.target.value)} type="text" placeholder='Enter your name' id="name" />
          </div>

          <div>
              <label htmlFor='email' >Email</label>
              <input onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='Enter your email' id="email" />
          </div>
          <div>
              <label htmlFor='password' >Password</label>
              <input onChange={(e)=>setPassword(e.target.value)} type="password" placeholder='Enter your password' id="password" />
          </div>
          <select onChange={(e)=> setRole(e.target.value)}>
              <option value={"user"}>user</option>

              <option value={"admin"}>admin</option>
          </select>

          <button type='button'>Signup</button>
      </form>

    </div>
  )
}

export default Register
