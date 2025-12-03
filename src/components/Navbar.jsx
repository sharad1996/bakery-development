import { NavLink, useLocation, useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";

import { MdOutlineBakeryDining } from "react-icons/md";

import { RxHamburgerMenu } from "react-icons/rx";

import { RxCross2 } from "react-icons/rx";

import { useState } from "react";

import { IoMdSearch } from "react-icons/io";

import { FaRegHeart } from "react-icons/fa";

import { FaCartPlus } from "react-icons/fa";

import Admin from "./Admin.jsx";

import User from "./User.jsx";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  let data = JSON.parse(localStorage.getItem("userinfo"));

  const navigate = useNavigate();

  const toggleFun = () => {
    setOpen(!open);
  };

  const handleLogout = () => {
    localStorage.removeItem("userinfo");
    localStorage.removeItem("token");

    navigate("/login");
  };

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

     

      <div className="relative flex justify-around gap-16 items-center">
        {/* Logout / Login Register */}
        <div className="cursor-pointer">
          {data && (data.role === "user" || data.role === "admin") ? (
            <button className="cursor-pointer" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link> /
              <Link to="/register">Register</Link>
            </>
          )}
        </div>

        {/* User Dashboard */}
        {data?.role === "user" && <Link to="/user">User Dashboard</Link>}

        {/* Admin Dashboard */}
        {data?.role === "admin" && <Link to="/admin">Admin Dashboard</Link>}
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
