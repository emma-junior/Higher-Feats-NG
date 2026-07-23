"use client";

// import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { LiaTimesSolid } from "react-icons/lia";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const pathname = usePathname();

  return (
    <header
      className={`navbar fixed top-0 left-0 w-full ${
        showDropdown ? "h-[70%] md:h-[50%]" : "h-16"
      } ${
        showDropdown ? "flex flex-col justify-start" : "flex justify-center"
      } items-center text-center bg-[#ecf0f1] z-9999 transition-all duration-300 ease-in-out`}
    >
      <div className="flex justify-between items-center w-[85%]">
        <div className="w-28 md:w-32 h-auto">
          <Link className="" href="/">
            <img
              src="/assets/updated-logo-black.png"
              alt="Picture of the author"
              className="w-full h-full"
            />
          </Link>
        </div>
        <ul
          className={`hidden lg:flex space-x-10 font-mulish text-primary-dark`}
        >
          <li
            className={`text-lg cursor-pointer hover:text-primary-color ${
              pathname === "/" ? "text-primary-color font-semibold" : ""
            }`}
          >
            <Link href="/">Home</Link>
          </li>
          <li
            className={`text-lg cursor-pointer hover:text-primary-color ${
              pathname === "/about-us" ? "text-primary-color font-semibold" : ""
            }`}
          >
            <Link className="" href="/about-us">
              About
            </Link>
          </li>
          <li
            className={`text-lg cursor-pointer hover:text-primary-color ${
              pathname === "/educators-dialogue"
                ? "text-primary-color font-semibold"
                : ""
            }`}
          >
            <Link className="" href="/educators-dialogue">
              Educators Dialogue
            </Link>
          </li>
          <li className="text-lg cursor-pointer hover:text-primary-color">
            <Link
              className=""
              href="https://selar.com/99317p6w37"
              target="_blank"
              rel="noopener noreferrer"
            >
              Shop
            </Link>
          </li>
          <li
            className={`text-lg cursor-pointer hover:text-primary-color ${
              pathname === "/contact-us"
                ? "text-primary-color font-semibold"
                : ""
            }`}
          >
            <Link className="" href="/contact-us">
              Contact
            </Link>
          </li>
        </ul>
        {showDropdown ? (
          <LiaTimesSolid
            onClick={() => setShowDropdown(!showDropdown)}
            size={30}
            className="flex lg:hidden "
          />
        ) : (
          <IoIosMenu
            onClick={() => setShowDropdown(!showDropdown)}
            size={30}
            className="flex lg:hidden "
          />
        )}
      </div>
      {showDropdown && (
        <ul className="space-y-7 mx-auto font-mulish text-primary-dark">
          <li
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-lg cursor-pointer"
          >
            <Link className="" href="/">
              Home
            </Link>
          </li>
          <li
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-lg cursor-pointer"
          >
            <Link className="" href="/about-us">
              About
            </Link>
          </li>
          <li
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-lg cursor-pointer"
          >
            <Link className="" href="/educators-dialogue">
              Educators Dialogue
            </Link>
          </li>
          <li
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-lg cursor-pointer"
          >
            <Link
              className=""
              href="https://selar.com/99317p6w37"
              target="_blank"
              rel="noopener noreferrer"
            >
              Shop
            </Link>
          </li>
          <li
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-lg cursor-pointer"
          >
            <Link className="" href="/contact-us">
              Contact
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
