import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

return ( <nav className="bg-slate-800 text-white px-4 sm:px-6 py-3"> <div className="flex justify-between items-center">
{/* Logo */} <div className="logo font-bold text-xl sm:text-2xl"> <span className="text-green-800">&lt;</span> <span>Pass</span> <span className="text-green-800"> OP/&gt;</span> </div>


    {/* Desktop Menu */}
    <ul className="hidden md:flex gap-6">
      <li>
        <a className="hover:text-orange-500" href="#">
          Home
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          About
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          Services
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          Blog
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          Contact
        </a>
      </li>
    </ul>

    {/* GitHub Icon - Desktop */}
    <a href="https://github.com/RamjiDeveloper" className="hidden md:block">
      <img
        className="w-11 invert cursor-pointer ring-white ring-1 rounded-full"
        src="/github.svg"
        alt="github logo"
      />
    </a>

    {/* Hamburger Button */}
    <button
      className="md:hidden text-2xl"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      {menuOpen ? <FaTimes /> : <FaBars />}
    </button>
  </div>

  {/* Mobile Menu */}
  <div
    className={`md:hidden overflow-hidden transform transition-all duration-500 ease-in-out ${
      menuOpen
        ? "max-h-96 opacity-100 translate-x-0 mt-3"
        : "max-h-0 opacity-0 -translate-x-10"
    }`}
  >
    <ul className="flex flex-col gap-4 text-center">
      <li>
        <a className="hover:text-orange-500" href="#">
          Home
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          About
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          Services
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          Blog
        </a>
      </li>
      <li>
        <a className="hover:text-orange-500" href="#">
          Contact
        </a>
      </li>
    </ul>

    <a href="https://github.com/RamjiDeveloper" className="flex justify-center mt-4">
      <img
        className="w-11 invert cursor-pointer ring-white ring-1 rounded-full"
        src="/github.svg"
        alt="github logo"
      />
    </a>
  </div>
</nav>


);
}

export default Navbar;
