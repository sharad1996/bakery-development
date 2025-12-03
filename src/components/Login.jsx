import React from "react";

import { useState } from "react";
import { post } from "../Services/ApiEndPoints";

import {toast} from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");

  const [password, setPassWord] = useState("");

  const navigate = useNavigate() ;



  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await post("/api/auth/login", { email, password });

     console.log("res", res);



     localStorage.setItem("token",res?.data?.token) ;

     let user = JSON.stringify(res?.data?.user)

     localStorage.setItem("userinfo",user);


  const userinfo = JSON.parse(localStorage.getItem("userinfo") );



  if(userinfo.role === 'admin'){

         navigate("/admin")
  }
  else{
      navigate("/user");


  }





      setEmail(" ");
      setPassWord(" ");






    } catch (error) {

      // toast.error(res.data.message);

      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  }

  return (
    <div className='flex  items-center  justify-center min-h-screen px-4 bg-gray-100 px-4 '>



      <form className='w-100 h-100 flex shadow-lg shadow-white   flex-col justify-center items-center gap-6' onSubmit={handleLogin}>

                 <h1 className='text-center text-green-400 text-3xl'>Login</h1>
          <div className='flex flex-col w-full gap-1'>
              <label htmlFor='email'>Email</label>
              <input required className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={(e)=>setEmail(e.target.value)} type="email" id="email" value={email} placeholder='Enter your email' />
          </div>

          <div className='flex flex-col w-full gap-1'>
              <label htmlFor='pass'>Password</label>
              <input required className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={(e)=>setPassWord(e.target.value)} type="password" id="pass" value={password} placeholder='Enter your password' />
          </div>

          <button className='bg-green-400 p-4 w-40  rounded-xl' type="submit">Login</button>

          <p>Do not have an Account ?</p>
          <h3>Register Now</h3>  <Link className="bg-green-400 p-4 w-40 hover:bg-green-200  rounded-xl"  to="/register">Register</Link>
      </form>

    </div>


  );
};

export default Login;
