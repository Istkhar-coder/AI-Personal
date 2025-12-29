import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { AiOutlineLogin, AiOutlineLogout } from "react-icons/ai";

export const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    navigate("/"); 
  };

  return (
    <nav className="flex justify-between bg-[#f2f2f2] shadow-[0_4px_40px_0_rgba(255,255,255,0.15)] items-center px-10 py-6 text-black">
      <div className="flex justify-center items-center gap-[50px]">
        <h1 className="text-3xl font-extrabold">SnapStyle</h1>
        <ul className="flex space-x-8 font-medium text-xl mt-2">
          <li>
            <Link to="/" className="hover:text-pink-300 transition-all duration-300">
              Home
            </Link>
          </li>
          <li>
            <Link to="/explore" className="hover:text-pink-300 transition-all duration-300">
              Explore
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-pink-300 transition-all duration-300">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/blog" className="hover:text-pink-300 transition-all duration-300">
              Blog
            </Link>
          </li>
        </ul>
      </div>
      {!token ? (
        <button
          className="flex bg-black items-center gap-2 cursor-pointer border px-5 py-2 rounded-full hover:text-purple-600 transition-all duration-300"
          onClick={() => navigate("/login")}
        >
          <AiOutlineLogin className="text-lg text-white" />
          <p className="text-white">Log In</p>
        </button>
      ) : (
        <button
          className="flex bg-black items-center gap-2 border cursor-pointer px-5 py-2 rounded-full hover:text-purple-600 transition-all duration-300"
          onClick={handleLogout}
        >
          <AiOutlineLogout className="text-lg text-white" />
          <p className="text-white">Logout</p>
        </button>
      )}
    </nav>
  );
};
