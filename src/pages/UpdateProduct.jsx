import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {get, patch } from "../Services/ApiEndPoints.js";

import {toast} from "react-hot-toast";

import { useState } from "react";

const UpdateProduct = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [image, setImage] = useState(null);

  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);


  const navigate = useNavigate() ;






  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await get(`/api/admin/getsingle/${id}`);

        setProduct(res?.data?.product);

        setPhotoPreview(res?.data?.product?.image?.url);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, [id]);


  const handleSubmit = async(e)=>{

       e.preventDefault() ;


       try {

        setLoading(true);

          const formData = new FormData();

          formData.append("name",product.name);

          formData.append("price",product.price);

          formData.append("description",product.description);

          formData.append("category",product.category);

          if(image){
              formData.append("image",image)
          }

          const res = await patch(`/api/admin/updateproduct/${id}`, formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          })



          toast.success(res?.data?.message);

          navigate("/admin")





       } catch (error) {

            console.log(error);

       }
       finally{
          setLoading(false);

       }




  }












  if (!product) return <h2 className="text-center mt-10">Loading...</h2>;

  return (
    <div className="flex flex-col justify-center items-center">

         <h1 className="m-8 ">Update Product</h1>
      <form className="md:w-200 h-220   p-7  shadow-lg shadow-gray-500 rounded-xl flex flex-col m-8 justify-center items-center gap-10" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="">Name</label>
          <input className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400" value={product.name}  onChange={(e) => setProduct({ ...product, name: e.target.value })} type="text" name="name" />
        </div>

        <div>
          <label htmlFor="">Price</label>
          <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400'  value={product.price}  onChange={(e) => setProduct({ ...product, price: e.target.value })} type="number" name="price" />
        </div>

        <div>
          <label htmlFor="">Description</label>
          <textarea className='border w-70 border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' value={product.description}   onChange={(e) => setProduct({ ...product, description: e.target.value })} type="text" name="description" />
        </div>

        <div>
          <label htmlFor="">Category</label>
          <input className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400' value={product.category}  onChange={(e) => setProduct({ ...product, category: e.target.value })} type="text" name="category" />
        </div>

        {photoPreview && (
          <img
            src={photoPreview}
            alt="Product"
            className="w-40 h-40 mb-3 border rounded object-cover"
          />
        )}

        <label className="block mb-2 font-semibold">Upload New Photo</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            setImage(file);
            setPhotoPreview(URL.createObjectURL(file));
          }}
          className='border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-green-400'
        />

        <button
          type="submit"

          className="bg-blue-600 text-white  py-2 px-2 rounded"
        >
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
};

export default UpdateProduct;
