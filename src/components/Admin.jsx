import axios from "axios";
import React from "react";

import { Link } from "react-router-dom";

import { get,del } from "../Services/ApiEndPoints";

import { useState } from "react";

import { RiBallPenFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";

import toast from "react-hot-toast";

const Admin = () => {
  const [data, setData] = useState([]);

  const handleProducts = async () => {
    try {
      const res = await get("/api/admin/getProdtCategory");

      setData(res?.data?.products);

      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteData = async(id)=>{

         try {

            const res = await del(`/api/admin/deleteproduct/${id}`);

            //console.log("delted data ---->",res)

             toast.success(res.data.message);

             handleProducts();


         } catch (error) {

             console.log(error);

         }

  }

  return (
    <div className="flex flex-col mt-10 mb-20">
      <h1 className="text-center mb-15 text-2xl">
        Welcome to Admin Dashboard.
      </h1>

      <div className="flex">
        <div className="md:w-[20%] w-[32%] min-h-screen md:h-full h-40 border flex flex-col items-start gap-5 p-3 md:px-10 md:py-10">
          <Link
            className="bg-blue-500 rounded-xl lg:p-5 p-2 m-0 text-white"
            to="/addproduct"
          >
            Add Product
          </Link>
          <button
            onClick={handleProducts}
            className="bg-green-500 text-white p-5 rounded-xl"
          >
            View All Products
          </button>
        </div>

        <div className="w-[80%] min-h-screen h-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 mx-10">
          {data.map((item) => (
            <div className="w-60 h-60 flex flex-col items-center   shadow-lg shadow-gray-300  ">
              <h1>{item.name}</h1>
              <img
                className="w-40 h-30 object-cover hover:scale-105"
                src={item.image.url}
              />

              <p> {item.description}</p>

              <h3 className="font-bold">₹ {item.price}</h3>

              <div className="flex justify-evenly gap-13 items-center ">
              <Link to={`/updateproduct/${item._id}`}><RiBallPenFill title="Update product" size={30} /></Link>
                <MdDelete title="Delete" onClick={()=>deleteData(item._id)} size={30}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
