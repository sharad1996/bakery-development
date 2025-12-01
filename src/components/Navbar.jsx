import { NavLink } from "react-router-dom";

import { Link } from "react-router-dom";

import { MdOutlineBakeryDining } from "react-icons/md";

import { RxHamburgerMenu } from "react-icons/rx";

import { RxCross2 } from "react-icons/rx";

import { useState } from "react";

import { IoMdSearch } from "react-icons/io";

import { FaRegHeart } from "react-icons/fa";

import { FaCartPlus } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleFun = () => {
    setOpen(!open);
  };

  const [showPopup, setShowPopup] = useState(false);

  function handleClickBtn() {
    alert("Button is focused ");
  }

  return (
    <div className="flex gap-10 justify-between shadow rounded-xl my-2 h-15">
      <div className="my-2 relatve hidden md:flex ">
        <Link to="/">
          <span className="text-[#be185d] md:text-2xl md:mt-20 md:mx-10 cursor-pointer items-center ">
            Bakery <MdOutlineBakeryDining className="absolute top-5 left-4" />
          </span>{" "}
        </Link>
      </div>
      <div className="hidden md:flex relative lg:flex  gap-10 my-4   ">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${isActive ? "text-green-400" : ""} hover:text-green-400`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/menu"
          className={({ isActive }) =>
            `${isActive ? "text-green-400" : ""} hover:text-green-400`
          }
        >
          Menu
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `${isActive ? "text-green-400" : ""} hover:text-green-400`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `${isActive ? "text-green-400" : ""} hover:text-green-400`
          }
        >
          Contact
        </NavLink>
      </div>

      <div
        onMouseEnter={() => setShowPopup(true)}
        onMouseLeave={() => setShowPopup(false)}
        className="relative flex justify-around gap-16 hidden md:block "
      >
        <div className="cursor-pointer absolute ">
          <Link to="/login">Login </Link>/ <Link to="/register">Register</Link>
        </div>

        {showPopup && (
          <div className="absolute top-8 right-0 bg-white shadow-lg p-5 rounded-lg w-64 z-50">
            <div className="flex justify-between">
              <h2 className="text-lg font-semibold mb-3">Login</h2>

              <Link to="/register" className="hover:text-red-500">
                Click on Account
              </Link>
            </div>

            <input
              type="text"
              placeholder="Email"
              className="border w-full px-2 py-1 rounded mb-3"
            />
            <input
              type="password"
              placeholder="Password"
              className="border w-full px-2 py-1 rounded mb-3"
            />
            <button className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700">
              Login
            </button>
          </div>
        )}



      </div>


      <div className="relative hidden md:block">
      <div className="absolute top-2 left-12 cursor-pointer">
          <IoMdSearch size={30} />
        </div>

        <div className="absolute top-2 left-25 cursor-pointer">
          <FaRegHeart size={25} />
        </div>



        <div className="absolute top-2 left-35 relative cursor-pointer">
          <FaCartPlus size={24} />
          <div className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
            0
          </div>
      </div>

      </div>

      {/* For mobile screen */}

      <div
        className="md:hidden my-3 mx-4 text-3xl cursor-pointer"
        onClick={toggleFun}
      >
        {open ? <RxCross2 /> : <RxHamburgerMenu />}
      </div>

      {
        <div>
          <div className="my-2 relatve flex   md:hidden ">
            <Link to="/">
              <span className="text-[#be185d] absolute left-40 md:text-2xl md:mt-20 md:mx-10 cursor-pointer">
                Bakery
                <MdOutlineBakeryDining className="absolute top-1 left-13" />
              </span>
            </Link>
          </div>
        </div>
      }

      {open && (
        <div className="md:hidden absolute top-10  left-10 flex flex-col justify-center items-center bg-[#f4e4e6] gap-10  my-1 z-10 w-[250px] h-[300px] shadow-blue-600  rounded-xl ">
          <NavLink
            to="/"
            className={({ isActive }) => `${isActive ? "text-green-400" : ""} `}
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-green-400" : "")}
            to="/menu"
          >
            Menu
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-green-400" : "")}
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-green-400" : "")}
            to="/contact"
          >
            Contact
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Navbar;
