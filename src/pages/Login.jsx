// src/pages/Login.jsx
import { useState } from "react";
import { motion } from "framer-motion";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="login-bg min-h-screen w-full flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="login-box relative z-10 bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-[90%] max-w-[420px] border border-white/20 text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-4 rounded-full">
            <i className="fa-solid fa-graduation-cap text-white text-2xl"></i>
          </div>
        </div>

        <h1 className="text-white text-2xl font-semibold mb-2">
          EduLMS Portal
        </h1>
        <p className="text-gray-300 mb-6">
          Access your learning management system
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option>Student</option>
            <option>Instructor</option>
            <option>Admin</option>
            <option>Content Creator</option>
          </select>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-2 rounded-lg text-white font-medium hover:opacity-90 transition"
          >
            Sign In
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-4">
          Demo credentials — any email with selected role
        </p>
      </motion.div>
    </div>
  );
}
