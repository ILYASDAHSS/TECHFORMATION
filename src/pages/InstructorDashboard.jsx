import { useCourse } from "../context/CourseContext";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function InstructorDashboard() {
  const { user, courses, addCourse, deleteCourse } = useCourse();
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "",
    level: "Beginner",
    duration: "",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop",
    description: "",
  });

  const handleAddCourse = (e) => {
    e.preventDefault();
    addCourse({
      ...newCourse,
      instructor: user.name,
      curriculum: [{ id: "01", title: "Introduction" }],
    });
    setShowModal(false);
    setNewCourse({
      title: "",
      category: "",
      level: "Beginner",
      duration: "",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop",
      description: "",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      deleteCourse(id);
    }
  };

  // Mock calculation: Total sales based on a hypothetical $100 price per student per course
  // In a real app, this would come from a transaction DB.
  const totalSales = 12500; // Example: $12,500 total generated
  const instructorShare = totalSales * 0.8;
  const platformShare = totalSales * 0.2;

  if (!user || user.isInstructor !== true) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">Access Denied</h2>
          <Link
            to="/instructor/login"
            className="text-blue-600 hover:underline"
          >
            Please log in as an instructor.
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top Navigation */}
      <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">
            FA
          </div>
          <span className="text-xl font-semibold tracking-wide">
            Formation Academic
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-slate-300">
            Welcome, <span className="text-white font-medium">{user.name}</span>
          </span>
          <Link
            to="/"
            className="text-sm border border-slate-600 px-4 py-2 rounded hover:bg-slate-800 transition"
          >
            View Site
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          {/* Revenue Card 80% */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
              Your Earnings (80%)
            </p>
            <h3 className="text-4xl font-bold text-slate-800 mt-2">
              ${instructorShare.toLocaleString()}
            </h3>
            <p className="text-green-600 text-sm mt-2 flex items-center">
              <span className="font-bold mr-1">↑ 12%</span> vs last month
            </p>
          </div>

          {/* Platform Share Card 20% */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-slate-300">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
              Platform Fees (20%)
            </p>
            <h3 className="text-4xl font-bold text-slate-600 mt-2">
              ${platformShare.toLocaleString()}
            </h3>
            <p className="text-slate-400 text-sm mt-2">Service & Hosting</p>
          </div>

          {/* Total Students Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
              Total Enrolled Students
            </p>
            <h3 className="text-4xl font-bold text-slate-800 mt-2">1,248</h3>
            <p className="text-blue-600 text-sm mt-2">
              Active across 3 courses
            </p>
          </div>
        </motion.div>

        {/* Course List */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-800 text-lg">
              Your Active Courses
            </h3>
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              + Create New Course
            </button>
          </div>

          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-3 font-medium">Course Title</th>
                <th className="px-6 py-3 font-medium">Level</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/50 transition">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {course.title}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{course.level}</td>
                  <td className="px-6 py-4 text-slate-600">
                    {course.category || "General"}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(course.id)}
                      className="text-red-500 hover:text-red-700 font-medium text-sm border border-red-200 px-3 py-1 rounded hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add Course Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">
                  Create New Course
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleAddCourse} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Course Title
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newCourse.title}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Category
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newCourse.category}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, category: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Level
                    </label>
                    <select
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newCourse.level}
                      onChange={(e) =>
                        setNewCourse({ ...newCourse, level: e.target.value })
                      }
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 4 Weeks"
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newCourse.duration}
                      onChange={(e) =>
                        setNewCourse({ ...newCourse, duration: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Description
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    rows="3"
                    value={newCourse.description}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        description: e.target.value,
                      })
                    }
                  ></textarea>
                </div>
                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold"
                  >
                    Publish Course
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
