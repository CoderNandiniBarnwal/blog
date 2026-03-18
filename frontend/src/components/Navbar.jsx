import React from "react";
import { FaSearch } from "react-icons/fa";
import { IoCart } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

function Navbar() {
  // const navigate = useNavigate();
  return (
    <div>
      <div>
        <div className="flex w-[100%]">
          <div className="w-[20%] mx-[1%]">
            <img src="logo.png" alt="logo" className="w-[140px] p-0" />
          </div>

          <div className="flex justify-end items-center w-[80%] mx-[1%]">
            <input
              type="text"
              placeholder="Search products..."
              // value={search}
              // onChange={(e) => setSearch(e.target.value)}
              className="flex px-4 text-white border-2 border-gray-600 w-[180px] mr-2 outline-none"
            />
            {/* <button onClick={handleSearch}> */}
            <button>
              <FaSearch className="text-4xl mr-4  " />
            </button>

            <Link to="/login">
              <div className="flex ml-6">
                <h2 className="font-bold text-2xl ml-1">Login</h2>
              </div>
            </Link>

            <Link to="/addBlog">
              <div className="flex ml-6">
                <h2 className="font-bold text-2xl ml-1">Add-Blog</h2>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <div>
        <img src="banner.jpg" alt="banner" className="w-[100%] relative" />
        <div className="absolute left-100 right-10 top-40  bottom-10 w-[55%] h-[340px]">
          <div className="flex justify-end">
            <span className="bg-gray-600 text-white px-4 py-1 text-right text-2xl font-semibold">
              Version 3
            </span>
          </div>
          <h1 className="font-extrabold text-8xl text-gray-600 text-right mt-1">
            Squaretype
          </h1>
          <p className="font-bold text-right text-5xl text-gray-200 mt-4">
            Content-Based Blog & Magazine WordPress Theme
          </p>
          <div className="text-right mr-3 mt-[30px]">
            <button className="bg-gray-600 text-white px-4 py-2 font-bold text-2xl rounded-2xl mr-[-10px]">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
