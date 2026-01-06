import { motion } from "framer-motion";
import { useCourse } from "../context/CourseContext";

const categories = [
  {
    id: 1,
    name: "General Discussion",
    description: "Talk about anything and everything related to learning.",
    threads: 124,
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
  },
  {
    id: 2,
    name: "Development Hub",
    description: "Share code, ask for help, and discuss the latest in tech.",
    threads: 89,
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
  },
  {
    id: 3,
    name: "Design Square",
    description: "Show off your UI/UX work and get constructive feedback.",
    threads: 56,
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h14a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

const announcements = [
  {
    id: 1,
    title: "New AI Course Launched!",
    date: "Dec 20, 2025",
    author: "Admin",
    tag: "News",
  },
  {
    id: 2,
    title: "Community Meetup in Paris",
    date: "Jan 15, 2026",
    author: "Events Team",
    tag: "Event",
  },
];

export default function Community() {
  const { user } = useCourse();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-orange-400 uppercase bg-orange-400/10 rounded-full border border-orange-400/20">
              Formation Community
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Connect, Share & <span className="text-orange-500">Learn</span>{" "}
              Together
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-slate-300 mb-10">
              Join thousands of students and instructors in our official
              community hub. Share your progress, get help, and find
              collaborators.
            </p>

            {!user && (
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg transition-all shadow-lg shadow-orange-500/25">
                  Join the Community
                </button>
                <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-all border border-slate-700">
                  Browse Discussions
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Discussions Categories */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-slate-800">
                  Discussion Boards
                </h2>
                <button className="text-sm font-semibold text-orange-600 hover:text-orange-700">
                  New Topic +
                </button>
              </div>

              {categories.map((cat, index) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-orange-200 transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-5">
                    <div className="p-3 bg-slate-50 text-orange-500 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      {cat.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-orange-600 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-slate-500 text-sm mb-4">
                        {cat.description}
                      </p>
                      <div className="flex items-center text-xs font-semibold text-slate-400 gap-4">
                        <span className="flex items-center gap-1">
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
                              d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                            />
                          </svg>
                          {cat.threads} Threads
                        </span>
                        <span className="flex items-center gap-1">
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
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          Last post 2h ago
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Announcements */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-orange-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.167H3.38a1.76 1.76 0 01-1.76-1.76V8.167a1.76 1.76 0 011.76-1.76h1.096l2.147-6.167a1.76 1.76 0 013.417.592zM15 17h1m4-10h1M17 14h.01M17 10h.01M19 12h.01"
                    />
                  </svg>
                  Announcements
                </h3>
                <div className="space-y-6">
                  {announcements.map((item) => (
                    <div
                      key={item.id}
                      className="pb-6 border-b border-slate-100 last:border-0 last:pb-0"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded mr-2">
                        {item.tag}
                      </span>
                      <h4 className="font-bold text-slate-800 mt-2 mb-1 hover:text-orange-500 cursor-pointer transition-colors">
                        {item.title}
                      </h4>
                      <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                        <span>{item.author}</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-orange-500 text-white p-8 rounded-2xl shadow-xl shadow-orange-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <h3 className="text-lg font-bold mb-6 relative z-10">
                  Community Stats
                </h3>
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div>
                    <p className="text-orange-100 text-xs font-semibold uppercase tracking-wider">
                      Members
                    </p>
                    <p className="text-2xl font-bold">12,402</p>
                  </div>
                  <div>
                    <p className="text-orange-100 text-xs font-semibold uppercase tracking-wider">
                      Posts
                    </p>
                    <p className="text-2xl font-bold">45.2k</p>
                  </div>
                </div>
                <button className="w-full mt-6 py-3 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-colors">
                  Check Leaderboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
