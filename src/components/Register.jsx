import React from "react";

import { useState } from "react";
import { post } from "../Services/ApiEndPoints";

import toast from "react-hot-toast";

import { Link } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [role, setRole] = useState("user");

  async function handleSubmit(e) {
    e.preventDefault();

    console.log(name, email, password, role);

    try {
      const res = await post("/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      if (res.status === 201) {
        toast.error(res?.data?.message);
      } else {
        toast.success(res?.data?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  }

  return (
    <div className="flex justify-center min-h-screen px-4 bg-gray-100 px-4 ">
      <form
        onSubmit={handleSubmit}
        className="w-100 h-110 shadow-lg p-8 my-20 shadow-white flex-col justify-center items-center gap-6"
      >
        <h1 className="text-center text-gray-500 text-xl">Sign up</h1>
        <div className="flex flex-col w-full gap-1 mb-3">
          <label htmlFor="name">Name</label>
          <input
            required
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter your name"
            id="name"
          />
        </div>
        <div className="flex flex-col w-full gap-1 mb-3">
          <label htmlFor="email">Email</label>
          <input
            required
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            id="email"
          />
        </div>
        <div className="flex flex-col w-full gap-1 mb-3">
          <label htmlFor="password">Password</label>
          <input
            required
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter your password"
            id="password"
          />
        </div>
        <select
          className="flex flex-col w-full gap-1 mb-3 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value={"user"}>user</option>

          <option value={"admin"}>admin</option>
        </select>

        <div className="flex justify-center">
        <button className="bg-green-500 p-3  rounded-xl" type="submit">
          Signup
        </button>  </div>


        <p className="m-5">Have an Account Login Now !</p>
        <div className="flex justify-center ">
        <Link className="bg-green-400 p-4 w-20  rounded-xl" to="/login">
          Login
        </Link>

        </div>
      </form>
    </div>
  );
};

export default Register;
