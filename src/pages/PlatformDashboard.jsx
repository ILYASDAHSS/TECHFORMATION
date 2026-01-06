import { useCourse } from "../context/CourseContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function PlatformDashboard() {
  const { user, courses } = useCourse();

  // Mock Global Calculation
  // In a real app, this would be an aggregation query of all transaction records.
  // We'll simulate higher numbers since this is the "Aggregated" view.
  const totalGlobalSales = 184500; // Aggregated from all professors
  const platformRevenue = totalGlobalSales * 0.2;
  const professorPayouts = totalGlobalSales * 0.8;

  const totalStudents = 3420;
  const activeInstructors = 8;

  if (!user || !user.isOwner) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-yellow-500 mb-4">
            Restricted Access
          </h2>
          <Link
            to="/owner/login"
            className="text-zinc-400 hover:text-white underline"
          >
            Return to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white">
      {/* Top Navigation */}
      <nav className="border-b border-zinc-800 bg-black px-8 py-5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-yellow-600/50 flex items-center justify-center">
            <span className="text-yellow-500 font-serif font-bold text-xl">
              F
            </span>
          </div>
          <div>
            <h1 className="text-lg font-serif tracking-wide text-white">
              FORMATION <span className="text-yellow-600">EXECUTIVE</span>
            </h1>
            <p className="text-xs text-zinc-500 uppercase tracking-wider">
              Global Operations
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-right hidden md:block">
            <p className="text-xs text-zinc-500 uppercase">Logged in as</p>
            <p className="text-sm font-medium text-white">Administrator</p>
          </div>
          <Link
            to="/"
            className="text-xs border border-zinc-700 text-zinc-400 px-4 py-2 hover:border-yellow-600 hover:text-yellow-500 transition"
          >
            EXIT TO SITE
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        {/* KPI Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          {/* Primary KPI - Platform Revenue */}
          <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-yellow-900/20 to-black border border-yellow-600/30 p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
              <svg
                className="w-24 h-24 text-yellow-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
            <p className="text-yellow-500 text-xs font-bold uppercase tracking-widest mb-2">
              Net Platform Revenue (20%)
            </p>
            <h2 className="text-5xl font-serif text-white mb-2">
              ${platformRevenue.toLocaleString()}
            </h2>
            <div className="w-full bg-zinc-800 h-1 mt-4">
              <div className="bg-yellow-600 h-1 w-[75%]"></div>
            </div>
            <p className="text-zinc-500 text-xs mt-2">
              Target: $40,000 / Month
            </p>
          </div>

          {/* Global Sales */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-center">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">
              Total Transaction Volume
            </p>
            <h3 className="text-3xl font-light text-white">
              ${totalGlobalSales.toLocaleString()}
            </h3>
            <p className="text-green-500 text-xs mt-2 flex items-center gap-1">
              ↑ 8.4% <span className="text-zinc-600">vs last month</span>
            </p>
          </div>

          {/* Payouts */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-center">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">
              Instructor Payouts (80%)
            </p>
            <h3 className="text-3xl font-light text-zinc-300">
              ${professorPayouts.toLocaleString()}
            </h3>
            <p className="text-zinc-600 text-xs mt-2">Pending this cycle</p>
          </div>
        </motion.div>

        {/* Secondary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Active Instructors List */}
          <div className="border border-zinc-800 bg-black p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-serif text-lg">
                Top Performing Instructors
              </h3>
              <span className="text-xs text-zinc-500 uppercase tracking-wider">
                {activeInstructors} Active
              </span>
            </div>
            <div className="space-y-4">
              {[
                {
                  name: "Prof. DAHSS ILYAS",
                  course: "FULL STACK & MERN STACK",
                  rev: "$12,400",
                },
                {
                  name: "Dr. SAID IBRAHIMI",
                  course: "mobile",
                  rev: "$9,200",
                },
                { name: "NOUR OUTHMANE", course: "MOBILE", rev: "$8,150" },
                {
                  name: "DOUAE EZAHIRE ",
                  course: "DATA SCIENCE",
                  rev: "$5,300",
                },
              ].map((inst, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b border-zinc-900 pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm text-zinc-300 font-medium">
                      {inst.name}
                    </p>
                    <p className="text-xs text-zinc-600">{inst.course}</p>
                  </div>
                  <span className="text-sm text-yellow-600/80 font-mono">
                    {inst.rev}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 text-xs text-zinc-500 hover:text-white py-2 border border-zinc-900 hover:border-zinc-700 transition">
              VIEW ALL INSTRUCTORS
            </button>
          </div>

          
          <div className="border border-zinc-800 bg-black p-6">
            <h3 className="text-white font-serif text-lg mb-6">
              System Status
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-zinc-900 rounded">
                <p className="text-xs text-zinc-500 uppercase mb-1">
                  Total Students
                </p>
                <p className="text-2xl text-white">
                  {totalStudents.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-zinc-900 rounded">
                <p className="text-xs text-zinc-500 uppercase mb-1">
                  Active Courses
                </p>
                <p className="text-2xl text-white">42</p>
              </div>
              <div className="p-4 bg-zinc-900 rounded">
                <p className="text-xs text-zinc-500 uppercase mb-1">
                  Server Usage
                </p>
                <p className="text-2xl text-green-500">12%</p>
              </div>
              <div className="p-4 bg-zinc-900 rounded">
                <p className="text-xs text-zinc-500 uppercase mb-1">
                  Support Tickets
                </p>
                <p className="text-2xl text-yellow-500">3</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
