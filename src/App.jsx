import { Routes, Route, Outlet } from "react-router-dom";
import { CourseProvider } from "./context/CourseContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Features from "./pages/Features";
import CourseDetail from "./pages/CourseDetail";

import About from "./pages/About";
import Community from "./pages/Community";
import Register from "./components/register";
import Login from "./components/Log_in";
import Payment from "./components/Payment";

import Contact from "./pages/Contact";
import InstructorLogin from "./pages/InstructorLogin";
import InstructorDashboard from "./pages/InstructorDashboard";
import OwnerLogin from "./pages/OwnerLogin";
import PlatformDashboard from "./pages/PlatformDashboard";

export default function App() {
  return (
    <CourseProvider>
      <Routes>
        {/* Student Layout with Navbar */}
        <Route
          element={
            <>
              <Navbar />
              <Outlet />
              <Footer />
            </>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/course/:id" element={<CourseDetail />} />

          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/payment" element={<Payment />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/community" element={<Community />} />
        </Route>

        {/* Instructor Portal Routes - No Navbar */}
        <Route path="/instructor/login" element={<InstructorLogin />} />
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />

        {/* Platform Owner Routes - No Navbar */}
        <Route path="/owner/login" element={<OwnerLogin />} />
        <Route path="/platform/dashboard" element={<PlatformDashboard />} />
      </Routes>
    </CourseProvider>
  );
}
