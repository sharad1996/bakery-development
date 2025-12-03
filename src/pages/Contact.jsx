import React, { useRef } from "react";


import { useState } from "react";
import { post } from "../Services/ApiEndPoints";

import {toast} from "react-hot-toast";

export const Contact = () => {

  const [name,setName] = useState("");

  const [email,setEmail] = useState("");

  const [message,setMessage] = useState("");



  const sendEmail = async(e) => {

      e.preventDefault();

      try {

          const res = await post('/api/contact',{name,email,message});


          toast.success(res?.data?.message);

          setName("");
          setEmail("");
          setMessage("");

          


      } catch (error) {

           console.log(error);


      }


  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 px-4">

        <h1 className="text-center text-4xl my-10 ">Contact us</h1>


      <form
        className="w-full max-w-[400px] bg-white shadow-md rounded-xl p-8 flex flex-col gap-4"

        onSubmit={sendEmail}
      >
        <label className="font-semibold">Name</label>
        <input
          className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
          type="text"
          onChange={(e)=>setName(e.target.value)}
          name="name"
          required
        />

        <label className="font-semibold">Email</label>
        <input
          className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
          type="email"
          onChange={(e)=>setEmail(e.target.value)}
          name="email"
          required
        />

        <label className="font-semibold">Message</label>
        <textarea
          className="border border-gray-300 rounded-md px-3 py-2 h-24 resize-none outline-none focus:ring-2 focus:ring-green-400"
          name="message"
          onChange={(e)=>setMessage(e.target.value)}
          required
        ></textarea>

        <button
          type="submit"
          value="Send"
          className="mt-4 bg-green-500 text-white font-semibold rounded-md px-4 py-2 cursor-pointer hover:bg-green-600 transition"
        >Send </button>
      </form>
    </div>
  );
};

export default Contact;
