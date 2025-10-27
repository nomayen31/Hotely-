import { useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import { FiSearch } from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import avatarImg from "../../../assets/images/placeholder.jpg";
import Container from "../Container";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full fixed z-30 bg-white shadow-sm">
      <div className="border-b-[1px] py-3">
        <Container>
          <div className="flex items-center justify-between gap-3">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src="https://i.ibb.co/4ZXzmq5/logo.png"
                width="80"
                height="50"
                alt="logo"
                className="cursor-pointer"
              />
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex items-center justify-between rounded-full border-[1px] px-4 py-2 shadow-sm hover:shadow-md transition cursor-pointer gap-3">
              <span className="text-sm font-medium">Anywhere</span>
              <span className="h-5 w-[1px] bg-gray-300" />
              <span className="text-sm font-medium">Any week</span>
              <span className="h-5 w-[1px] bg-gray-300" />
              <span className="text-sm text-gray-500">Add guests</span>
              <div className="p-2 bg-rose-500 rounded-full text-white">
                <FiSearch size={15} />
              </div>
            </div>

            {/* Right Side */}
            <div className="relative">
              <div className="flex items-center gap-3">
                
                {/* Become a host */}
                <button className="hidden md:block text-sm font-semibold hover:bg-neutral-100 px-3 py-2 rounded-full transition">
                  Host your home
                </button>

                {/* User Profile Menu */}
                <div
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-2 md:px-3 md:py-2 border-[1px] border-neutral-300 rounded-full flex items-center gap-2 cursor-pointer hover:shadow-md transition"
                >
                  <AiOutlineMenu />
                  <img
                    className="hidden md:block rounded-full"
                    src={user?.photoURL || avatarImg}
                    alt="avatar"
                    width="30"
                    height="30"
                  />
                </div>
              </div>

              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute right-0 top-12 bg-white shadow-lg rounded-xl w-40 overflow-hidden text-sm animate-fadeIn">
                  {user ? (
                    <>
                      <button
                        onClick={logOut}
                        className="w-full text-left px-4 py-3 hover:bg-neutral-100 transition"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="block px-4 py-3 hover:bg-neutral-100 transition"
                      >
                        Login
                      </Link>
                      <Link
                        to="/signup"
                        className="block px-4 py-3 hover:bg-neutral-100 transition"
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>
        </Container>
      </div>
    </div>
  );
};

export default Navbar;
