

import { useState } from "react";
import { SweetDummyApi } from "../../data.js";




const SweetProducts = ()=>{

     const [data,setData] = useState(SweetDummyApi) ;





     return(

          <div className="mt-10">

              <h1 className="text-center mb-10 text-4xl font-bold">Sweet Products</h1>

              <div className="grid lg:grid-cols-2 grid-cols-1 mx-10 gap-20 mb-20">
                 {
                      data.map((item)=>(
                           <div className="md:w-[480px] md:h-[400px] w-[300px] h-[280px] rounded-xl flex flex-col shadow-lg shadow-blue-300 justify-center items-center" key={item.id}>
                              <h1 className="font-bold">{item.name}</h1>
                              <img className="md:w-80 md:h-70 w-60 h-50 object-cover rounded-xl" src={item.image} />
                              <p>{item.description}</p>
                              <h3><span className="font-bold">Price</span> : {item.price}</h3>
                           </div>
                      ))
                 }
              </div>

          </div>
     )

}


export default SweetProducts ;
