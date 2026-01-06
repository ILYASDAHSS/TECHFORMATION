import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCourse } from "../context/CourseContext";

export default function InstructorLogin() {
  const navigate = useNavigate();
  const { loginInstructor } = useCourse();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = loginInstructor(formData.email, formData.password);
    if (success) {
      navigate("/instructor/dashboard");
    } else {
      setError(
        "Invalid instructor credentials. Must use an '@formation.com' email."
      );
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-900">
      {/* Left Side - Professional Image/Branding */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center p-12 text-white bg-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 z-0"></div>
        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl font-light mb-6 leading-tight tracking-wide">
              Formation{" "}
              <span className="font-bold text-blue-400">Academic</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 font-light">
              Empowering educators to shape the future. <br />
              Manage your curriculum, track performance, and grow your impact.
            </p>
            <div className="border-l-4 border-blue-400 pl-4 py-2">
              <p className="text-slate-400 italic">
                "The art of teaching is the art of assisting discovery."
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-20 bg-slate-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md space-y-8 bg-white p-10 rounded-xl shadow-xl border border-slate-200"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-800">
              Instructor Portal
            </h2>
            <p className="mt-2 text-slate-500">
              Secure access for faculty & partners
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Academic Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white outline-none"
                  placeholder="professor@formation.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white outline-none"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-slate-800 hover:bg-blue-600 transition-all duration-300"
            >
              Access Dashboard
            </button>

            <div className="text-center mt-4">
              <Link
                to="/"
                className="text-sm text-slate-500 hover:text-blue-600"
              >
                ← Back to Student Site
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
