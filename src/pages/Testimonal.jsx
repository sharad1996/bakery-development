 import { useState } from "react";
 import { TestimonalData } from "../../data.js";

import { MdKeyboardArrowLeft } from "react-icons/md";
 import { MdKeyboardArrowRight } from "react-icons/md";

 const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


const Testimonal = () => {
   const [currentIndex, setCurrentIndex] = useState(1);

 const [data, setData] = useState(TestimonalData);

  const [activeIndex,setActiveIndex] = useState(0) ;


   const handleLeftClick = () => {
     setCurrentIndex(currentIndex === 0 ? data.length - 1 : currentIndex - 1);

     setActiveIndex(currentIndex)
   };

   const handleRightClick = () => {
     setCurrentIndex(currentIndex === data.length - 1 ? 0 : currentIndex + 1);

     setActiveIndex(currentIndex)
  };

  const handleButtonData = (idx)=>{

   setActiveIndex(idx);


         setCurrentIndex(idx) ;


  }

  return (
    <div className="relative lg:mb-20 ">
      {
        <div className="mb-5">
          <MdKeyboardArrowLeft
            className="absolute top-5 left-2"
            onClick={
                 handleLeftClick

            }
            size={30}
          />
          <p className="mx-10 mb-3">{data[currentIndex].description}</p>

          <MdKeyboardArrowRight
            className="absolute top-5 right-2"
            onClick={handleRightClick}
            size={30}
          />

          <h1 className="text-center mb-7 text-red-500">{data[currentIndex].author}</h1>

          <div className="flex lg:gap-10 gap-4 justify-center">
            {d.map((item, index) => (
              <div
                onClick={() => handleButtonData(index)}
                key={index}
                className={` w-2 h-2 rounded-4xl ${activeIndex === index ? "bg-black" : "bg-gray-400"}` }
              >
                <p className="px-3 py-3 ">{}</p>
              </div>
            ))}
          </div>






        </div>
      }
    </div>
  );
};

export default Testimonal;
