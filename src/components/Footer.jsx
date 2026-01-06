import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="32"
                height="32"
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
              <span className="text-xl font-bold">Formation</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Empowering learners worldwide with cutting-edge skills and expert
              guidance. Join our community today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-500">
              Explore
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className="hover:text-white transition font-medium text-orange-400"
                >
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Instructor */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-500">
              Access
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Student Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition">
                  Register
                </Link>
              </li>
              <li className="pt-4">
                <Link
                  to="/instructor/login"
                  className="text-sm font-medium text-slate-500 hover:text-blue-400 transition flex items-center gap-1"
                >
                  <span>Instructor Portal</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    ></path>
                  </svg>
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  to="/owner/login"
                  className="text-xs text-zinc-600 hover:text-yellow-600 transition"
                >
                  Admin Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Formation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
