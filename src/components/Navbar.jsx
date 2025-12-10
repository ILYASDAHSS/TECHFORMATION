import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-orange-500 w-full p-4">
        <p className="text-center font-bold text-white">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi,
          nisi maxime.
        </p>
      </div>

      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="flex items-center justify-between p-4 relative">
          <div className="flex items-center gap-4">
            <svg
              width="54"
              height="54"
              viewBox="0 0 54 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="54" height="54" rx="8" fill="#FF9500" />
              <path
                d="M11.167 43.6667L22.0003 32.8333H32.8337V22L43.667 32.8333L32.8337 43.6667H11.167Z"
                fill="white"
              />
              <path
                d="M11.167 22L22.0003 32.8333V22H32.8337L43.667 11.1667H22.0003L11.167 22Z"
                fill="white"
              />
            </svg>

            <ul className="hidden md:flex gap-6 text-lg font-medium">
              <li className="cursor-pointer hover:text-orange-500">
                <Link to="/">Home</Link>
              </li>
              <li className="cursor-pointer hover:text-orange-500">
                <Link to="/features">Features</Link>
              </li>
              <li className="cursor-pointer hover:text-orange-500">
                <Link to="/about">About</Link>
              </li>
              <li className="cursor-pointer hover:text-orange-500">
                <Link to="/services">Services</Link>
              </li>
              <li className="cursor-pointer hover:text-orange-500">
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="hidden md:flex gap-3 items-center">
            <button className="bg-orange-500 text-white px-4 py-2 rounded font-semibold hover:bg-orange-600 transition">
              Sign Up
            </button>
            <button className="border border-orange-500 text-orange-500 px-4 py-2 rounded font-semibold hover:bg-orange-500 hover:text-white transition">
              Log In
            </button>
          </div>

          <button
            className="md:hidden text-orange-500"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute top-full left-0 w-full bg-red-100 shadow-md md:hidden">
              <ul className="flex flex-col gap-4 p-4 text-lg font-medium">
                <li>
                  <Link to="/" className="block hover:text-orange-500">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/features" className="block hover:text-orange-500">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="block hover:text-orange-500">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="block hover:text-orange-500">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="block hover:text-orange-500">
                    Contact
                  </Link>
                </li>
              </ul>

              <div className="flex flex-col gap-3 p-4 pt-0">
                <button className="bg-orange-500 text-white px-4 py-2 rounded font-semibold hover:bg-orange-600 transition">
                  Sign Up
                </button>
                <button className="border border-orange-500 text-orange-500 px-4 py-2 rounded font-semibold hover:bg-orange-500 hover:text-white transition">
                  Log In
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
