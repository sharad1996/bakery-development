import React from "react";

import { useState } from "react";
import { post } from "../Services/ApiEndPoints";

const Login = () => {
  const [email, setEmail] = useState("");

  const [password, setPassWord] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await post("/api/auth/login", { email, password });

      console.log("res", res);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='flex  items-center  justify-center min-h-screen px-4 bg-gray-100 px-4 '>



      <form className='w-100 h-100 flex shadow-lg shadow-white   flex-col justify-center items-center gap-6' onSubmit={handleLogin}>

                 <h1 className='text-center text-green-400 text-3xl'>Login</h1>
          <div className='flex flex-col w-full gap-1'>
              <label htmlFor='email'>Email</label>
              <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={(e)=>setEmail(e.target.value)} type="email" id="email" value={email} placeholder='Enter your email' />
          </div>

          <div className='flex flex-col w-full gap-1'>
              <label htmlFor='pass'>Password</label>
              <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={(e)=>setPassWord(e.target.value)} type="password" id="pass" value={password} placeholder='Enter your password' />
          </div>

          <button className='bg-green-400 p-4 w-40  rounded-xl' type="submit">Login</button>
      </form>

    </div>

    
  );
};

export default Login;
