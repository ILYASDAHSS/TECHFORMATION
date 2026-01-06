import { useParams, Link } from "react-router-dom";
import { useCourse } from "../context/CourseContext";
import { motion } from "framer-motion";
import { useState } from "react";

export default function CourseDetail() {
  const { id } = useParams();
  const { courses, user } = useCourse();
  const course = courses.find((c) => c.id.toString() === id);
  const [activeVideo, setActiveVideo] = useState(null);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Course Not Found
        </h1>
        <Link to="/features" className="text-orange-500 hover:underline">
          Back to Courses
        </Link>
      </div>
    );
  }

  // Determine which items are accessible
  // If user.isPaid is true, ALL items are accessible.
  // If user.isPaid is false, only the first 3 items (index 0, 1, 2) are accessible.
  const isAccessible = (index) => user.isPaid || index < 3;

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <Link
          to="/features"
          className="inline-flex items-center text-sm text-gray-500 hover:text-orange-500 mb-8 transition-colors"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-orange-100 text-orange-600 text-sm font-semibold rounded-full">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                  {course.level}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              <p className="text-gray-600 leading-relaxed text-lg">
                {course.description}
              </p>
            </div>

            {/* Video Player Placeholder */}
            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-xl relative group">
              {activeVideo ? (
                <div className="w-full h-full flex items-center justify-center text-white bg-gray-900">
                  <div className="text-center">
                    <p className="text-xl font-bold mb-2">
                      Playing: {activeVideo.title}
                    </p>
                    <p className="text-gray-400 text-sm">
                      This is a simulation. In a real app, video would play
                      here.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full border border-white/30">
                      <svg
                        className="w-12 h-12 text-white fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!user.isPaid && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-orange-900 mb-1">
                    Unlock Full Access
                  </h3>
                  <p className="text-orange-800 text-sm">
                    Get lifetime access to all videos and resources.
                  </p>
                </div>
                <Link
                  to="/payment"
                  className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg transition-colors shadow-lg hover:shadow-orange-500/30"
                >
                  Upgrade Now
                </Link>
              </div>
            )}
          </div>

          {/* Sidebar (Right) - Curriculum */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Curriculum
              </h3>
              <div className="space-y-3">
                {course.curriculum.map((item, index) => {
                  const locked = !isAccessible(index);

                  return (
                    <div
                      key={item.id}
                      onClick={() => !locked && setActiveVideo(item)}
                      className={`
                        flex items-center gap-4 p-4 rounded-xl border transition-all duration-200
                        ${
                          locked
                            ? "bg-gray-50 border-gray-100 opacity-75 cursor-not-allowed"
                            : "bg-white border-gray-100 hover:border-orange-500/30 hover:shadow-md cursor-pointer"
                        }
                        ${
                          activeVideo?.id === item.id
                            ? "ring-2 ring-orange-500 border-transparent bg-orange-50"
                            : ""
                        }
                      `}
                    >
                      <div
                        className={`
                        w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
                        ${
                          locked
                            ? "bg-gray-200 text-gray-500"
                            : "bg-orange-100 text-orange-600"
                        }
                      `}
                      >
                        {locked ? (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                          </svg>
                        ) : (
                          item.id
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${
                            locked ? "text-gray-500" : "text-gray-900"
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {locked ? "Locked" : "15 mins"}
                        </p>
                      </div>

                      {!locked && (
                        <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                          <svg
                            className="w-3 h-3"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
