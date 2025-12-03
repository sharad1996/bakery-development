



import React from 'react'

import { useState } from 'react'
import { post } from '../Services/ApiEndPoints';

import {toast} from 'react-hot-toast';

import { useNavigate } from 'react-router-dom';

const AddProduct = () => {

  const [form,setForm] = useState({
      name:"",
      price:0,
      description:"",
      category:"",


  })

  const [loading, setLoading] = useState(false);

   const navigate = useNavigate();



  const [image,setImage] = useState(null);




  const handleChange = (e)=>{

         setForm({...form, [e.target.name]:[e.target.value]});

  }

  const handleImage = (e)=>{

    setImage(e.target.files[0]);

  }


  const handleSubmit = async(e)=>{

         e.preventDefault();


         if(!image){

            alert("Image is required ");

         }

         setLoading(true);

         const formData = new FormData() ;

         formData.append("name",form.name);

         formData.append("price",form.price);

         formData.append("description",form.description);

         formData.append("category",form.category);

         formData.append("image",image)

          try {

             const res = await post('/api/admin/addproduct',formData,{headers : { "Content-Type": "multipart/form-data" }})

             console.log("res from addproduct",res);


           toast.success("product added successfully");

           navigate("/admin")
           


          } catch (error) {

            console.log(error);

          }
          finally{
             setLoading(false)
          }

  }

  return (
    <div className='flex flex-col justify-center items-center'>

        <h1 className='text-center'>Add Products</h1>

        <form onSubmit={handleSubmit} className='md:w-180 max-w-screen max-h-screen p-7  shadow-lg shadow-gray-500 rounded-xl flex flex-col m-8 justify-center items-center gap-10'>

            <div className='flex flex-col gap-3'>
                 <label htmlFor='name'>Name</label>
                 <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={handleChange} type="text" name="name" placeholder='Enter Product Name' id="name"></input>
            </div>

            <div className='flex flex-col gap-3'>
                <label htmlFor='price'>Price</label>
                <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={handleChange} type="number" name="price" id="price" placeholder='Enter price of product' />
            </div>


            <div className='flex flex-col gap-3'>
                <label htmlFor='desc'>Description</label>
                <textarea className='border w-70 border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={handleChange} name="description" type="text" id="desc" placeholder='Description' />
            </div>

            <div className='flex flex-col gap-3'>
                <label htmlFor='category'></label>
                <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' onChange={handleChange} name="category" type="text" id="category" placeholder='Enter Category' />
            </div>

            <div className='flex flex-col gap-3'>
                <label htmlFor='img'></label>
                <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' type="file" id="img" onChange={handleImage} accept="image/*" placeholder='Upload Product image' />
            </div>


           <button className='p-4 text-white rounded-xl  bg-blue-500' type="submit">  {loading ? "Adding..." : "Add Product"}</button>




        </form>

    </div>
  )
}

export default AddProduct
