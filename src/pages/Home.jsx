import Herosection from "../components/Herosection";

import Testimonal from "./Testimonal.jsx";

import foodbackground from "../assets/foodbackground.webp"
import { Link } from "react-router-dom";



import { homedata1 ,homedata2} from "../../data.js";



const Home = ()=>{

      console.log(homedata1)

      return(

        <div>
            <Herosection />


            <div className="grid md:grid-cols-3 grid-cols-1 mb-20 bg-[#ffe4e6] w-full md:h-60 h-90 items-center">
              {


                homedata1.map((item)=>(
                    <div key={item.id} className="flex gap-10 mx-8 ">


                      <div>
                         <img className="w-40 " src={item.image} />

                      </div>

                      <div>
                         <h1>{item.name}</h1>
                         <p>{item.description}</p>
                      </div>


                    </div>
                ))



              }
            </div>

            <div>
              <Testimonal />
            </div>

            <div className="grid md:grid-cols-4 grid-cols-1 gap-10 mb-8 justify-center">

              {
                homedata2.map((item)=>(
                    <div className="flex h-30 gap-8 shadow-lg items-center justify-center shadow-amber-400 rounded-2xl">

                      <div>

                         <img src={item.image} />

                      </div>

                      <div>
                          <h1>{item.name}</h1>
                          <p>{item.description}</p>
                      </div>

                    </div>
                ))
              }

            </div>

            <div>

            <div
        style={{ backgroundImage: `url(${foodbackground})` }}
        className="w-full h-[500px] bg-cover bg-center flex flex-col justify-center items-center"
      >
        <p className="text-center my-16 mb-8 text-white">DISCOVER OUR DELIGHTS</p>

        <h1 className="text-center mb-8 text-white text-4xl">Let’s Build Something Delicious, Together</h1>

        <p className="mb-5  text-white text-center md:mx-40 mx-10">
          Becoming a part of the Shree Gangour Sweets franchise network is
          simple. Reach out to us to learn more about the requirements and start
          your journey toward owning a thriving business. Take the first step
          today, become a franchise partner and spread the joy of Shree Gangour
          Sweets to your city!
        </p>

         <Link className="bg-gray-900 w-86 rounded-xl h-10 px-4 py-2 text-white text-center " to="#">BECOME A FRANCHISE PARTNER TODAY!</Link>

      </div>
            </div>

        </div>
      )
}

export default Home ;
