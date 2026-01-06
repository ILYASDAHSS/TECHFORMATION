import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCourse } from "../context/CourseContext";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Features() {
  const { courses } = useCourse();

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1]">
              Elevate Your Skills with <br className="hidden md:block"/>
              <span className="text-orange-500">Industry Experts</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-600 leading-relaxed lg:pl-10 border-l-4 border-orange-100"
          >
            <p>
              Explore our curated selection of courses designed to provide comprehensive
              knowledge and practical experience. Whether you're starting out or looking
              to specialize, find the perfect path for your career growth.
            </p>
          </motion.div>
        </div>

        {/* Courses Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {courses.map((course) => (
            <motion.div 
              key={course.id}
              variants={itemVariants}
              className="group bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-orange-500/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative Gradient Blob */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
                
                {/* Image Section */}
                <div className="lg:col-span-4 overflow-hidden rounded-xl h-64 lg:h-auto">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content Section */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-orange-100/50 text-orange-600 text-sm font-semibold rounded-full">
                        {course.duration}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                        {course.level}
                      </span>
                      <span className="text-sm text-gray-400 font-medium ml-auto">
                        Instructor: <span className="text-gray-900">{course.instructor}</span>
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                      {course.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">
                      {course.description}
                    </p>
                  </div>

                  {/* Bottom Action Section */}
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-6 border-t border-gray-100">
                    
                    {/* Curriculum Preview (Horizontal Scroll on Mobile, Grid on Desktop) */}
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Curriculum Preview</span>
                        <div className="h-px bg-gray-100 flex-1"></div>
                      </div>
                      <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                        {course.curriculum.slice(0, 3).map((item) => (
                          <div key={item.id} className="flex-shrink-0 flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                            <span className="font-bold text-orange-400">{item.id}</span>
                            <span>{item.title}</span>
                          </div>
                        ))}
                        {course.curriculum.length > 3 && (
                          <div className="flex-shrink-0 text-sm text-gray-400 px-2 py-1.5">
                            +{course.curriculum.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>

                    <Link 
                      to={`/course/${course.id}`}
                      className="w-full md:w-auto px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-orange-500 transition-colors duration-300 shadow-lg hover:shadow-orange-500/30 flex-shrink-0 flex items-center justify-center"
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-500 mb-6">Not sure where to start?</p>
          <button className="px-8 py-3 bg-white border-2 border-orange-500 text-orange-500 font-bold rounded-full hover:bg-orange-50 transition-all">
            Get a Free Consultation
          </button>
        </motion.div>
      </div>
    </div>
  );
}
