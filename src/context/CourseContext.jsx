import { createContext, useState, useEffect, useContext } from "react";

const CourseContext = createContext();

// Initial data from Features.jsx
const initialCourses = [
  {
    id: 1,
    category: "Development",
    title: "Web Design Fundamentals",
    description:
      "Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800",
    duration: "4 Weeks",
    level: "Beginner",
    instructor: "John Smith",
    curriculum: [
      { id: "01", title: "Introduction to HTML" },
      { id: "02", title: "Styling with CSS" },
      { id: "03", title: "Responsive Design" },
      { id: "04", title: "Design Principles" },
      { id: "05", title: "Building a Website" },
    ],
  },
  {
    id: 2,
    category: "Design",
    title: "UI/UX Design Mastery",
    description:
      "Master the art of creating intuitive user interfaces and enhancing user experiences. Learn design systems, wireframing, prototyping, and usability testing.",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a5638d07?auto=format&fit=crop&q=80&w=800",
    duration: "8 Weeks",
    level: "Intermediate",
    instructor: "Sarah Doe",
    curriculum: [
      { id: "01", title: "User Research" },
      { id: "02", title: "Wireframing & Basics" },
      { id: "03", title: "Prototyping Tools" },
      { id: "04", title: "Visual Design" },
      { id: "05", title: "Usability Testing" },
    ],
  },
  {
    id: 3,
    category: "Development",
    title: "Full Stack Development",
    description:
      "Go from zero to hero with our comprehensive full stack curriculum. Cover frontend frameworks, backend APIs, databases, and deployment strategies.",
    image:
      "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800",
    duration: "12 Weeks",
    level: "Advanced",
    instructor: "Mike Johnson",
    curriculum: [
      { id: "01", title: "React Fundamentals" },
      { id: "02", title: "Node.js & Express" },
      { id: "03", title: "Database Architecture" },
      { id: "04", title: "API Security" },
      { id: "05", title: "Cloud Deployment" },
    ],
  },
];

export function CourseProvider({ children }) {
  const [courses, setCourses] = useState(() => {
    const savedCourses = localStorage.getItem("courses");
    return savedCourses ? JSON.parse(savedCourses) : initialCourses;
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      // Check if it's a valid user object with email
      if (parsed && parsed.email) {
        return parsed;
      }
    }
    return null;
  });

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const addCourse = (newCourse) => {
    setCourses([...courses, { ...newCourse, id: Date.now() }]);
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  const updateCourse = (id, updatedCourse) => {
    setCourses(
      courses.map((course) =>
        course.id === id ? { ...updatedCourse, id } : course
      )
    );
  };

  const markAsPaid = () => {
    setUser({ ...user, isPaid: true });
  };

  const login = (email, password) => {
    // Regular user login (simulated)
    setUser({ email, isPaid: false });
    return true;
  };

  const loginInstructor = (email, password) => {
    // Simulated instructor login
    if (email.includes("@formation.com")) {
      setUser({
        email,
        isInstructor: true,
        name: "Dr. " + email.split("@")[0],
      });
      return true;
    }
    return false;
  };

  const loginOwner = (email, password) => {
    // Platform Owner login
    if (email === "owner@formation.com") {
      setUser({
        email,
        isOwner: true,
        name: "Platform Administrator",
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        user,
        addCourse,

        deleteCourse,
        updateCourse,
        markAsPaid,
        login,
        loginInstructor,
        loginOwner,
        logout,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  return useContext(CourseContext);
}
