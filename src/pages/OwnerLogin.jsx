import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCourse } from "../context/CourseContext";

export default function OwnerLogin() {
  const navigate = useNavigate();
  const { loginOwner } = useCourse();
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
    const success = loginOwner(formData.email, formData.password);
    if (success) {
      navigate("/platform/dashboard");
    } else {
      setError("Authorization Failed. Owner access only.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Golden Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-700"></div>
      <div className="absolute top-20 left-20 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-600/5 rounded-full blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md bg-zinc-900 border border-yellow-900/30 p-10 rounded-2xl shadow-2xl relative z-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif text-yellow-500 tracking-wider uppercase mb-2">
            Formation
          </h1>
          <p className="text-zinc-500 text-xs tracking-[0.3em] uppercase">
            Executive Platform Access
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-medium text-yellow-500/70 mb-2 uppercase tracking-wide">
              Administrator ID
            </label>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 outline-none transition-colors"
              placeholder="owner@formation.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-yellow-500/70 mb-2 uppercase tracking-wide">
              Secure Key
            </label>
            <input
              name="password"
              type="password"
              required
              className="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 outline-none transition-colors"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="text-red-500 text-xs text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-700 to-yellow-600 text-black font-bold py-3 px-4 hover:from-yellow-600 hover:to-yellow-500 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-yellow-900/20"
          >
            AUTHENTICATE
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-zinc-700 text-xs">
            Protected System. Unauthorized access is prohibited.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
